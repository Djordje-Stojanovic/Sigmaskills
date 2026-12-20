"""One reader per platform. Each returns {"items": [...], "gaps": [...], "route": "..."}.

A reader that is blocked reports the status as a gap and takes the next documented route for that
platform. Browser, session and network routes (references/reddit.md, references/x.md) sit after these.
"""
import html
import time
import json
import os
import re
import sys
import urllib.parse
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

import sr_core as core
from sr_core import item, strip_html

ATOM = "{http://www.w3.org/2005/Atom}"


def _q(s):
    return urllib.parse.quote(s, safe="")


def _result(items, gaps, route):
    return {"items": items, "gaps": gaps, "route": route}


def _blocked(host, resp):
    why = resp.note or ("blocked" if resp.status in (401, 403, 429) else "no data")
    return f"{host} HTTP {resp.status} ({why})" if resp.status else f"{host} unreachable ({why})"


# ============================ Reddit ============================

def reddit_plan(target, limit):
    """Return (kind, json_url, rss_url, query). kind: thread | search | top."""
    t = target.strip()
    m = re.match(r"https?://(?:www\.|old\.|new\.)?reddit\.com(/r/[^/?#]+/comments/[^?#]*)", t)
    if m:
        path = m.group(1).rstrip("/")
        return ("thread", f"https://old.reddit.com{path}.json?limit={limit * 3}&depth=3&sort=top",
                f"https://www.reddit.com{path}.rss?limit={min(limit * 3, 100)}", "")
    m = re.match(r"https?://(?:www\.|old\.)?reddit\.com/r/([^/?#]+)/?$", t)
    sub, query = (m.group(1), "") if m else (None, t)
    if not m:
        m = re.match(r"^/?r/([A-Za-z0-9_]+)\s*(.*)$", t)
        if m:
            sub, query = m.group(1), m.group(2).strip()
    if sub and not query:
        return ("top", f"https://old.reddit.com/r/{sub}/top.json?t=month&limit={limit}",
                f"https://www.reddit.com/r/{sub}/top/.rss?t=month&limit={limit}", "")
    base = f"r/{sub}/" if sub else ""
    restrict = "&restrict_sr=1" if sub else ""
    qs = f"q={_q(query)}{restrict}&sort=top&t=year"
    return ("search", f"https://old.reddit.com/{base}search.json?{qs}&limit={limit}",
            f"https://www.reddit.com/{base}search.rss?{qs}&limit={limit}", query)


def parse_reddit_listing(doc, scope="search hit; thread not opened"):
    out = []
    for ch in doc.get("data", {}).get("children", []):
        d = ch.get("data", {})
        if ch.get("kind") != "t3":
            continue
        out.append(item("reddit", "https://www.reddit.com" + d.get("permalink", ""), d.get("title", ""),
                        d.get("selftext", ""), d.get("score"), d.get("created_utc"), d.get("author", ""),
                        "r/" + d.get("subreddit", ""), "post", scope, comments=d.get("num_comments")))
    return out


def parse_reddit_thread(doc, limit, depth=3):
    """doc = [post listing, comment listing]. Keeps the top `limit` comments by score, any depth <= `depth`."""
    posts = parse_reddit_listing(doc[0], scope="full post")
    for p in posts:
        p["scope"] = "full post"
    flat = []

    def walk(children, level):
        for ch in children:
            if ch.get("kind") != "t1" or level > depth:
                continue
            d = ch["data"]
            if d.get("body") in ("[deleted]", "[removed]"):
                continue
            sub = posts[0]["source"] if posts else "reddit"
            flat.append(item("reddit", "https://www.reddit.com" + d.get("permalink", ""), "", d.get("body", ""),
                             d.get("score"), d.get("created_utc"), d.get("author", ""), sub, "comment",
                             f"comment depth {level}", thread=posts[0]["url"] if posts else ""))
            rep = d.get("replies")
            if isinstance(rep, dict):
                walk(rep.get("data", {}).get("children", []), level + 1)

    walk(doc[1].get("data", {}).get("children", []), 1)
    flat.sort(key=lambda i: -(i["score"] or 0))
    return posts + flat[:limit]


ARCTIC = "https://arctic-shift.photon-reddit.com/api"


def arctic_thread_urls(thread_url):
    """(post_url, tree_url) on the Arctic Shift archive for a Reddit thread URL; None when no id is in it."""
    m = re.search(r"/comments/([a-z0-9]+)", thread_url)
    if not m:
        return None
    tid = m.group(1)
    return f"{ARCTIC}/posts/ids?ids={tid}", f"{ARCTIC}/comments/tree?link_id=t3_{tid}&limit=9999"


def arctic_search_url(sub, query, limit, now=None):
    """Title search inside one subreddit over the last year (the archive needs a subreddit for a word search)."""
    since = time.strftime("%Y-%m-%d", time.gmtime((now or time.time()) - 365 * 86400))
    return f"{ARCTIC}/posts/search?subreddit={_q(sub)}&title={_q(query)}&after={since}&limit={min(100, max(limit, 1))}&sort=desc"


def _arctic_data(resp):
    """The `data` list of an Arctic Shift answer, or (None, why)."""
    try:
        doc = resp.json()
    except ValueError:
        return None, "arctic-shift answer unparseable"
    if doc.get("data") is None:
        return None, "arctic-shift: " + str(doc.get("error") or "no data")[:80]
    return doc["data"], ""


def parse_arctic_thread(post_doc, tree_doc, limit, depth=3):
    """Arctic Shift keeps Reddit's own shapes: the post, then the comment tree with nested replies."""
    posts = post_doc.get("data") or []
    doc = [{"data": {"children": [{"kind": "t3", "data": p} for p in posts[:1]]}},
           {"data": {"children": tree_doc.get("data") or []}}]
    out = parse_reddit_thread(doc, limit, depth)
    for i in out:
        i["scope"] += "; archive copy (Arctic Shift), votes as archived"
    return out


def parse_reddit_rss(xml_text, kind):
    root = ET.fromstring(xml_text)
    out = []
    for n, e in enumerate(root.iter(ATOM + "entry")):
        link = e.find(ATOM + "link")
        url = link.get("href") if link is not None else ""
        cat = e.find(ATOM + "category")
        sub = cat.get("label") if cat is not None else ""
        if not sub:
            m = re.search(r"/r/([^/]+)/", url)
            sub = f"r/{m.group(1)}" if m else "reddit"
        author = (e.findtext(f"{ATOM}author/{ATOM}name") or "").replace("/u/", "")
        text = re.sub(r"(?s)\s*submitted by\s+/u/\S+.*$", "", strip_html(e.findtext(ATOM + "content") or ""))
        if text in ("[deleted]", "[removed]"):
            continue
        is_comment = kind == "thread" and n > 0
        scope = "comment (rss, no votes)" if is_comment else ("full post (rss)" if kind == "thread" else "search hit; rss feed excerpt")
        out.append(item("reddit", url, "" if is_comment else (e.findtext(ATOM + "title") or ""), text, None,
                        e.findtext(ATOM + "updated") or e.findtext(ATOM + "published") or "", author, sub,
                        "comment" if is_comment else "post", scope))
    return out


def parse_ddg(html_text, host="reddit.com"):
    out = []
    for m in re.finditer(r'(?s)<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>(.*?)</a>.*?(?:class="result__snippet"[^>]*>(.*?)</a>)?', html_text):
        href = m.group(1)
        if "uddg=" in href:
            href = urllib.parse.unquote(href.split("uddg=")[1].split("&")[0])
        if host in href:
            out.append(item("reddit", href, strip_html(m.group(2)), strip_html(m.group(3) or ""), None, "", "",
                            "search engine", "post", "search snippet only; page not read"))
    return out


def parse_archive_html(html_text, url):
    """Archived old.reddit page: comment bodies are <div class="md">."""
    out = []
    for m in re.finditer(r'(?s)<div class="md">(.*?)</div>', html_text):
        t = strip_html(m.group(1))
        if t:
            out.append(item("reddit", url, "", t, None, "", "", "archive", "comment", "archive snapshot; votes unknown"))
    return out


def _norm(s):
    return " " + re.sub(r"[\W_]+", " ", (s or "").lower()).strip() + " "


def query_terms(query):
    """Quoted phrases stay whole; other words are single terms. Hyphens and underscores count as spaces."""
    phrases = re.findall(r'"([^"]+)"', query)
    rest = re.sub(r'"[^"]+"', " ", query)
    return [t for t in (_norm(x).strip() for x in phrases + rest.split()) if t]


def relevant(it, terms):
    hay = _norm(it["title"] + " " + it["text"])
    return all(t in hay for t in terms)


def keep_relevant(items, query):
    """Search hits count only if they hold every query term (or quoted phrase). Returns (kept, dropped_count)."""
    terms = query_terms(query)
    if not terms:
        return items, 0
    kept = [i for i in items if relevant(i, terms)]
    return kept, len(items) - len(kept)


def read_reddit(target, limit=10, depth=3, threads=2):
    kind, jurl, rurl, query = reddit_plan(target, limit)
    gaps = []
    items, route, dropped = [], "json", 0

    def screen(found):  # search hits must be on topic; thread and sub reads are the page asked for
        nonlocal dropped
        if kind != "search":
            return found
        found, n = keep_relevant(found, query)
        dropped = n  # per route attempt, so a retry does not double count
        return found

    r = core.get(jurl)
    if r.ok:
        try:
            d = r.json()
            items = screen(parse_reddit_thread(d, limit, depth) if kind == "thread" else parse_reddit_listing(d))
        except (ValueError, KeyError, IndexError):
            gaps.append("reddit json unparseable")
    else:
        gaps.append(_blocked("old.reddit.com json", r))
    if not items and kind == "thread" and arctic_thread_urls(jurl):
        route = "arctic-shift"
        post_url, tree_url = arctic_thread_urls(jurl)
        pr, tr = core.get(post_url), core.get(tree_url)
        if pr.ok and tr.ok:
            pdata, why = _arctic_data(pr)
            tdata, why2 = _arctic_data(tr)
            if pdata and tdata is not None:
                items = parse_arctic_thread({"data": pdata}, {"data": tdata}, limit, depth)
                if items and items[0]["kind"] == "post" and items[0]["text"] in ("[removed]", "[deleted]"):
                    live = core.get(rurl)  # the archive caught a removed copy: the live feed may still hold the body
                    try:
                        fresh = [i for i in parse_reddit_rss(live.text, "thread") if i["kind"] == "post"] if live.ok else []
                    except ET.ParseError:
                        fresh = []
                    if fresh:
                        items[0] = fresh[0]
                    else:
                        gaps.append("post body removed in the archive copy and the live feed; comments are complete")
            else:
                gaps.append(why or why2 or "arctic-shift has no copy of this thread yet")
        else:
            gaps.append(_blocked("arctic-shift", pr if not pr.ok else tr))
    if not items:
        route = "rss"
        r = core.get(rurl)
        if r.ok:
            try:
                items = screen(parse_reddit_rss(r.text, kind))
            except ET.ParseError:
                gaps.append("reddit rss unparseable")
        else:
            gaps.append(_blocked("reddit.com rss", r))
    in_sub = re.match(r"https://old\.reddit\.com/r/([^/]+)/search\.json", jurl)
    if not items and kind == "search" and in_sub and query:
        route = "arctic-shift"
        r = core.get(arctic_search_url(in_sub.group(1), query, limit))
        data, why = _arctic_data(r) if r.ok else (None, _blocked("arctic-shift", r))
        if data:
            listing = {"data": {"children": [{"kind": "t3", "data": p} for p in data]}}
            items = screen(parse_reddit_listing(listing, scope="search hit (Arctic Shift archive); thread not opened"))
        else:
            gaps.append(why or "arctic-shift: no hits")
    if not items:
        route = "search-engine"
        if kind == "thread":
            snap = core.get("https://archive.org/wayback/available?url=" + _q(rurl.split(".rss")[0].replace("www.", "old.")))
            snap_url = ""
            try:
                snap_url = snap.json()["archived_snapshots"]["closest"]["url"] if snap.ok else ""
            except (ValueError, KeyError):
                pass
            if snap_url:
                route = "archive"
                page = core.get(snap_url)
                items = parse_archive_html(page.text, snap_url)[:limit] if page.ok else []
                if not page.ok:
                    gaps.append(_blocked("web.archive.org", page))
            else:
                gaps.append("no archive snapshot for this thread")
        else:
            q = "site:reddit.com " + (query or re.sub(r"https?://[^/]+/", "", target))
            r = core.get("https://html.duckduckgo.com/html/?q=" + _q(q))
            if r.ok:
                items = screen(parse_ddg(r.text))[:limit]
            else:
                gaps.append(_blocked("duckduckgo.com", r))
    if dropped:
        gaps.append(f"relevance filter dropped {dropped} off-topic item(s) that lacked the query terms")
    if kind == "thread" and not items:
        gaps.append("BLOCKED: no comments could be read for this thread (json, arctic-shift, rss and wayback all failed); "
                    "take the browser route in references/reddit.md")
    # Open the top threads of a search so comments get read, not only titles.
    if kind != "thread" and threads and route in ("json", "rss", "arctic-shift") and items:
        top = sorted([i for i in items if "/comments/" in i["url"]], key=lambda i: -(i["score"] or 0))[:threads]
        for p in top:
            sub = read_reddit(p["url"], limit=max(3, limit // 2), depth=depth, threads=0)
            items += [i for i in sub["items"] if i["kind"] == "comment"]
            gaps += sub["gaps"]
    res = _result(items, gaps, route)
    res["dropped"] = dropped
    return res


# ============================ Hacker News ============================

def parse_hn_search(doc):
    out = []
    for h in doc.get("hits", []):
        oid = h.get("objectID")
        link = h.get("url") or ""
        text = strip_html(h.get("story_text") or "") or (f"links to {link}" if link else "")
        out.append(item("hn", f"https://news.ycombinator.com/item?id={oid}", h.get("title") or "", text,
                        h.get("points"), h.get("created_at"), h.get("author", ""), "news.ycombinator.com", "post",
                        "story hit; comments not opened", comments=h.get("num_comments"), link=link))
    return out


def parse_hn_item(doc, limit, depth=3):
    sid = doc.get("id")
    root = f"https://news.ycombinator.com/item?id={sid}"
    out = [item("hn", root, doc.get("title") or "", strip_html(doc.get("text") or ""), doc.get("points"),
                doc.get("created_at"), doc.get("author", ""), "news.ycombinator.com", "post", "full story")]

    def walk(kids, level):
        for k in kids:
            if len(out) > limit:
                return
            if k.get("text") and level <= depth:
                out.append(item("hn", f"https://news.ycombinator.com/item?id={k.get('id')}", "", strip_html(k["text"]),
                                None, k.get("created_at"), k.get("author", ""), "news.ycombinator.com", "comment",
                                f"comment depth {level}", thread=root))
            walk(k.get("children", []), level + 1)

    walk(doc.get("children", []), 1)
    return out


def read_hn(target, limit=10, depth=3, threads=1):
    m = re.search(r"news\.ycombinator\.com/item\?id=(\d+)", target) or re.fullmatch(r"(\d+)", target.strip())
    gaps = []
    if m:
        r = core.get(f"https://hn.algolia.com/api/v1/items/{m.group(1)}")
        if not r.ok:
            return _result([], [_blocked("hn.algolia.com", r)], "algolia")
        return _result(parse_hn_item(r.json(), limit, depth), gaps, "algolia")
    r = core.get(f"https://hn.algolia.com/api/v1/search?query={_q(target)}&tags=story&hitsPerPage={limit}")
    if not r.ok:
        return _result([], [_blocked("hn.algolia.com", r)], "algolia")
    items = parse_hn_search(r.json())
    for p in sorted(items, key=lambda i: -(i["score"] or 0))[:threads]:
        sub = read_hn(p["url"], limit=max(3, limit // 2), depth=depth)
        items += [i for i in sub["items"] if i["kind"] == "comment"]
        gaps += sub["gaps"]
    return _result(items, gaps, "algolia")


# ============================ GitHub ============================

def _gh_headers():
    h = {"Accept": "application/vnd.github+json"}
    tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not tok:
        rc, out = core.run_cmd(["gh", "auth", "token"], timeout=10)
        tok = out.strip() if rc == 0 else ""
    if tok:
        h["Authorization"] = "Bearer " + tok  # never printed or cached: the cache key hashes headers
    return h


def parse_gh_repo(d, releases):
    rel = ", ".join(f"{r.get('tag_name')} ({(r.get('published_at') or '')[:10]})" for r in releases[:5]) or "none"
    text = (f"{d.get('description') or ''} | stars {d.get('stargazers_count')}, forks {d.get('forks_count')}, "
            f"open issues+PRs {d.get('open_issues_count')}, last push {d.get('pushed_at')}, "
            f"license {(d.get('license') or {}).get('spdx_id')}, archived {d.get('archived')} | releases: {rel}")
    return item("github", d.get("html_url", ""), d.get("full_name", ""), text, d.get("stargazers_count"),
                d.get("pushed_at"), (d.get("owner") or {}).get("login", ""), "github.com/" + d.get("full_name", ""),
                "repo", "repo metadata via API", pushed_at=d.get("pushed_at"), stars=d.get("stargazers_count"),
                open_issues=d.get("open_issues_count"))


def parse_gh_issues(doc, repo=""):
    out = []
    for i in doc.get("items", []) if isinstance(doc, dict) else doc:
        reactions = (i.get("reactions") or {}).get("total_count", 0)
        out.append(item("github", i.get("html_url", ""), i.get("title", ""), i.get("body") or "",
                        reactions + (i.get("comments") or 0), i.get("created_at"), (i.get("user") or {}).get("login", ""),
                        "github.com/" + (repo or "/".join(i.get("repository_url", "").split("/")[-2:])), "issue",
                        f"issue {i.get('state')}; {i.get('comments')} comments", state=i.get("state")))
    return out


def parse_gh_search_repos(doc):
    return [parse_gh_repo(d, []) for d in doc.get("items", [])]


def read_github(target, limit=10, depth=3, threads=0):
    h = _gh_headers()
    api = "https://api.github.com"
    t = target.strip()
    m = re.match(r"(?:https?://github\.com/)?([\w.-]+/[\w.-]+?)(?:/issues/(\d+))?(?:\.git)?/?(?:\s+(.+))?$", t)
    if not m:
        r = core.get(f"{api}/search/repositories?q={_q(t)}&sort=stars&per_page={limit}", h)
        return _result(parse_gh_search_repos(r.json()) if r.ok else [], [] if r.ok else [_blocked("api.github.com", r)], "api")
    repo, num, words = m.group(1), m.group(2), (m.group(3) or "").strip()
    gaps = []
    if num:
        r = core.get(f"{api}/repos/{repo}/issues/{num}", h)
        c = core.get(f"{api}/repos/{repo}/issues/{num}/comments?per_page={limit}", h)
        if not r.ok:
            return _result([], [_blocked("api.github.com", r)], "api")
        items = parse_gh_issues([r.json()], repo)
        if c.ok:
            for x in c.json():
                items.append(item("github", x.get("html_url", ""), "", x.get("body") or "",
                                  (x.get("reactions") or {}).get("total_count", 0), x.get("created_at"),
                                  (x.get("user") or {}).get("login", ""), "github.com/" + repo, "comment", "issue comment"))
        return _result(items, gaps, "api")
    with ThreadPoolExecutor(3) as ex:
        fr = ex.submit(core.get, f"{api}/repos/{repo}", h)
        fl = ex.submit(core.get, f"{api}/repos/{repo}/releases?per_page=5", h)
        q = f"repo:{repo} is:issue " + (words or "bug")
        fi = ex.submit(core.get, f"{api}/search/issues?q={_q(q)}&sort=reactions&per_page={limit}", h)
    r, rel, iss = fr.result(), fl.result(), fi.result()
    items = []
    if r.ok:
        items.append(parse_gh_repo(r.json(), rel.json() if rel.ok else []))
    else:
        gaps.append(_blocked("api.github.com repo", r))
    if iss.ok:
        items += parse_gh_issues(iss.json(), repo)
    else:
        gaps.append(_blocked("api.github.com issue search", iss))
    return _result(items, gaps, "api")


# ============================ Stack Overflow ============================

def parse_so(doc, kind, question_url=""):
    out = []
    for q in doc.get("items", []):
        if kind == "question":
            out.append(item("stackoverflow", q.get("link", ""), strip_html(q.get("title", "")), strip_html(q.get("body", "")),
                            q.get("score"), q.get("creation_date"), (q.get("owner") or {}).get("display_name", ""),
                            "stackoverflow.com", "question",
                            f"question; {q.get('answer_count')} answers; accepted={bool(q.get('accepted_answer_id'))}",
                            question_id=q.get("question_id")))
        else:
            out.append(item("stackoverflow", f"https://stackoverflow.com/a/{q.get('answer_id')}", "", strip_html(q.get("body", "")),
                            q.get("score"), q.get("creation_date"), (q.get("owner") or {}).get("display_name", ""),
                            "stackoverflow.com", "answer", "accepted answer" if q.get("is_accepted") else "answer", thread=question_url))
    return out


def read_stackoverflow(target, limit=10, depth=3, threads=3):
    base = "https://api.stackexchange.com/2.3"
    m = re.search(r"stackoverflow\.com/questions/(\d+)", target)
    if m:
        qid = m.group(1)
        qs = [core.get(f"{base}/questions/{qid}?site=stackoverflow&filter=withbody")]
    else:
        qs = [core.get(f"{base}/search/advanced?order=desc&sort=votes&q={_q(target)}&site=stackoverflow&pagesize={limit}&filter=withbody")]
    if not qs[0].ok:
        return _result([], [_blocked("api.stackexchange.com", qs[0])], "api")
    items = parse_so(qs[0].json(), "question")
    gaps = []
    top = sorted(items, key=lambda i: -(i["score"] or 0))[: (1 if m else threads)]
    with ThreadPoolExecutor(3) as ex:
        futs = [(p, ex.submit(core.get, f"{base}/questions/{p['question_id']}/answers?order=desc&sort=votes&site=stackoverflow&pagesize=3&filter=withbody")) for p in top]
    for p, f in futs:
        a = f.result()
        if a.ok:
            items += parse_so(a.json(), "answer", p["url"])
        else:
            gaps.append(_blocked("api.stackexchange.com answers", a))
    return _result(items, gaps, "api")


# ============================ YouTube comments ============================

def parse_yt(info, limit):
    vid = info.get("webpage_url") or f"https://www.youtube.com/watch?v={info.get('id')}"
    chan = "youtube:" + (info.get("channel") or info.get("uploader") or "unknown")
    out = [item("youtube", vid, info.get("title", ""), info.get("description") or "", info.get("like_count"),
                info.get("upload_date"), info.get("channel") or "", chan, "video", "metadata + description",
                views=info.get("view_count"))]
    cs = [c for c in info.get("comments") or [] if c.get("text")]
    cs.sort(key=lambda c: -(c.get("like_count") or 0))
    for c in cs[:limit]:
        out.append(item("youtube", f"{vid}&lc={c.get('id')}", "", c["text"], c.get("like_count"), c.get("timestamp"),
                        c.get("author", ""), chan, "comment", "reply" if c.get("parent") not in (None, "root") else "top-level comment",
                        thread=vid))
    return out


def read_youtube(target, limit=10, depth=3, threads=0):
    rc, _ = core.run_cmd(["yt-dlp", "--version"], timeout=20)
    if rc != 0:
        return _result([], ["yt-dlp not installed or not on PATH (YouTube comments need it)"], "yt-dlp")
    src = target if re.match(r"https?://", target) else f"ytsearch1:{target}"
    args = ["yt-dlp", "--skip-download", "--write-comments", "--dump-single-json", "--no-warnings", "--no-playlist",
            "--extractor-args", f"youtube:max_comments={limit * 5},all,0,0;comment_sort=top", src]
    rc, out = core.run_cmd(args)
    if rc != 0 or not out.strip():
        return _result([], [f"yt-dlp failed (exit {rc}); video blocked, private or comments off"], "yt-dlp")
    info = json.loads(out)
    if info.get("entries"):
        info = info["entries"][0]
    return _result(parse_yt(info, limit), [], "yt-dlp")


# ============================ X ============================

X_GAP = ("X search and replies need a signed-in browser: run the JS in references/x.md on the search page, "
         "save its JSON, then `read.py x \"<query>\" --from-json FILE`. A post URL reads without a login.")
X_STATUS = re.compile(r"https?://(?:www\.|mobile\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|nitter\.[a-z.]+|xcancel)\.com/"
                      r"([A-Za-z0-9_]+)/status(?:es)?/(\d+)")


def parse_x_dump(doc):
    """doc = list of {text, datetime, url, author?, likes?} from the browser snippet."""
    out = []
    for t in doc if isinstance(doc, list) else doc.get("posts", []):
        url = t.get("url") or ""
        out.append(item("x", url, "", t.get("text", ""), t.get("likes"), t.get("datetime"), t.get("author", ""),
                        "x.com", "post", "post text as rendered in the browser; replies only if listed"))
    return out


def parse_x_fx(doc, url):
    """api.fxtwitter.com/status/ID: {"tweet": {text, likes, replies, created_at, author{screen_name}}}."""
    t = doc.get("tweet") or {}
    if not t.get("text") and not t.get("id"):
        return []
    return [item("x", url, "", t.get("text", ""), t.get("likes"), t.get("created_timestamp") or t.get("created_at", ""),
                 (t.get("author") or {}).get("screen_name", ""), "x.com", "post",
                 "full post (FxTwitter JSON); replies not included", replies=t.get("replies"), reposts=t.get("retweets"))]


def parse_x_syndication(doc, url):
    """cdn.syndication.twimg.com/tweet-result: the embed JSON (text, favorite_count, conversation_count, user)."""
    if not doc.get("text"):
        return []
    return [item("x", url, "", doc.get("text", ""), doc.get("favorite_count"), doc.get("created_at", ""),
                 (doc.get("user") or {}).get("screen_name", ""), "x.com", "post",
                 "full post (embed JSON); replies not included", replies=doc.get("conversation_count"))]


def parse_x_vx(doc, url):
    """api.vxtwitter.com/USER/status/ID: flat JSON (text, likes, replies, retweets, date_epoch, user_screen_name)."""
    if not doc.get("text"):
        return []
    return [item("x", url, "", doc["text"], doc.get("likes"), doc.get("date_epoch"), doc.get("user_screen_name", ""),
                 "x.com", "post", "full post (vxTwitter JSON); replies not included", replies=doc.get("replies"),
                 reposts=doc.get("retweets"))]


def parse_x_oembed(doc, url):
    """publish.twitter.com/oembed: the post as a <blockquote>; text in <p>, date in the last link. No counts."""
    m = re.search(r"(?s)<p[^>]*>(.*?)</p>", doc.get("html") or "")
    if not m:
        return []
    d = re.findall(r">([A-Z][a-z]+ \d{1,2}, \d{4})</a>", doc["html"])
    date = time.strftime("%Y-%m-%d", time.strptime(d[-1], "%B %d, %Y")) if d else ""
    return [item("x", url, "", strip_html(m.group(1)), None, date, doc.get("author_name", ""), "x.com", "post",
                 "full post text (oEmbed); no counts, replies not included")]


def read_x_status(target):
    """One post by URL, no login: FxTwitter, the embed (syndication) JSON, vxTwitter, then oEmbed."""
    m = X_STATUS.match(target.strip())
    user, sid = m.group(1), m.group(2)
    url = f"https://x.com/{user}/status/{sid}"
    gaps = []
    for route, api, parse in (("fxtwitter", f"https://api.fxtwitter.com/status/{sid}", parse_x_fx),
                              ("syndication", f"https://cdn.syndication.twimg.com/tweet-result?id={sid}&token=a",
                               parse_x_syndication),
                              ("vxtwitter", f"https://api.vxtwitter.com/{user}/status/{sid}", parse_x_vx),
                              ("oembed", f"https://publish.twitter.com/oembed?url={_q(url)}&omit_script=1", parse_x_oembed)):
        r = core.get(api)
        if r.ok:
            try:
                found = parse(r.json(), url)
            except ValueError:
                found = []
            if found:
                return _result(found, gaps + ["replies need the browser route in references/x.md"], route)
            gaps.append(f"{route}: no post in the answer")
        else:
            gaps.append(_blocked(route, r))
    return _result([], gaps + ["post unreadable without a browser: take the browser route in references/x.md"], "none")


def read_x(target, limit=10, depth=3, threads=0, from_json=None):
    if not from_json and X_STATUS.match(target.strip()):
        return read_x_status(target)
    if not from_json:
        if os.environ.get("DEEPSEEK_API_KEY"):
            q = target.strip()
            if q and "site:" not in q.lower():
                q = f"site:x.com {q}"
            res = read_deepseek_search(q, limit=limit, platform="x")
            x_hits = [it for it in res["items"] if re.search(r"https?://(?:www\.)?(?:x|twitter)\.com/", it["url"])]
            if x_hits:
                dropped = len(res["items"]) - len(x_hits)
                if dropped:
                    res["gaps"].append(f"filtered out {dropped} non-X result(s) from DeepSeek Search")
                res["items"] = x_hits
                res["dropped"] = dropped
            res["gaps"].append("snippet search via DeepSeek; replies and full threads need the browser route in references/x.md")
            return res
        return _result([], [X_GAP], "browser")
    if from_json == "-":
        raw = sys.stdin.read()
    else:
        with open(from_json, encoding="utf-8") as f:
            raw = f.read()
    items, gaps, dropped = parse_x_dump(json.loads(raw)), [], 0
    if target.strip() and target.strip() != "-":  # X search mixes in loose matches: keep posts that hold the query
        items, dropped = keep_relevant(items, target)
        if dropped:
            gaps.append(f"relevance filter dropped {dropped} off-topic post(s) that lacked the query terms")
    res = _result(items[:limit], gaps, "browser")
    res["dropped"] = dropped
    return res


# ============================ arXiv ============================

ARXIV_ID = re.compile(r"(?:arxiv\.org/(?:abs|pdf|html)/|^arxiv:|^)(\d{4}\.\d{4,5}|[a-z-]+(?:\.[A-Z]{2})?/\d{7})(v\d+)?(?:\.pdf)?/?$", re.I)


def parse_arxiv_atom(xml_text):
    """export.arxiv.org/api/query Atom feed -> one item per paper: abstract as text, PDF link alongside."""
    out = []
    for e in ET.fromstring(xml_text).iter(ATOM + "entry"):
        abs_url = (e.findtext(ATOM + "id") or "").strip().replace("http://", "https://")
        if "/abs/" not in abs_url:  # an API error comes back as an entry without a paper id
            continue
        pdf = next((ln.get("href") for ln in e.findall(ATOM + "link") if ln.get("title") == "pdf"), "")
        authors = [a.findtext(ATOM + "name") or "" for a in e.findall(ATOM + "author")]
        cats = [c.get("term") for c in e.findall(ATOM + "category")]
        out.append(item("arxiv", re.sub(r"v\d+$", "", abs_url), re.sub(r"\s+", " ", e.findtext(ATOM + "title") or ""),
                        re.sub(r"\s+", " ", e.findtext(ATOM + "summary") or ""), None, e.findtext(ATOM + "published"),
                        authors[0] if authors else "", "arxiv.org/" + (cats[0] if cats else "?"), "paper",
                        "abstract + metadata (arXiv API); full text in the PDF", pdf=pdf, authors=len(authors),
                        categories=cats, updated=e.findtext(ATOM + "updated")))
    return out


def parse_arxiv_abs(html_text, url):
    """arxiv.org/abs/ID page: the citation_* meta tags carry title, date, PDF and abstract."""
    meta = dict(re.findall(r'<meta name="(citation_\w+)" content="([^"]*)"', html_text))
    if not meta.get("citation_title"):
        return []
    return [item("arxiv", url, html.unescape(meta["citation_title"]), html.unescape(meta.get("citation_abstract", "")), None,
                 meta.get("citation_date", "").replace("/", "-"), meta.get("citation_author", ""), "arxiv.org", "paper",
                 "abstract + metadata (abs page); full text in the PDF", pdf=meta.get("citation_pdf_url", ""))]


def read_arxiv(target, limit=10, depth=3, threads=0):
    """An arXiv id or URL reads that paper; anything else searches all fields, most relevant first."""
    api = "https://export.arxiv.org/api/query?"
    m = ARXIV_ID.search(target.strip())
    if m:
        url = f"https://arxiv.org/abs/{m.group(1)}"
        r = core.get(api + "id_list=" + m.group(1))
    else:
        url = ""
        words = "+AND+".join(f"all:{_q(w)}" for w in query_terms(target))
        r = core.get(f"{api}search_query={words}&sortBy=relevance&max_results={limit}")
    gaps = []
    if r.ok:
        try:
            found = parse_arxiv_atom(r.text)
            if found:
                return _result(found[:limit], gaps, "api")
        except ET.ParseError:
            pass
        gaps.append("export.arxiv.org: no paper in the answer")
    else:
        gaps.append(_blocked("export.arxiv.org", r))
    if url:  # the API is down or slow: the abstract page holds the same metadata
        page = core.get(url)
        if page.ok and (found := parse_arxiv_abs(page.text, url)):
            return _result(found, gaps, "abs-page")
        gaps.append(_blocked("arxiv.org abs page", page) if not page.ok else "arxiv.org abs page: no citation meta")
    return _result([], gaps, "none")


# ============================ SEC EDGAR ============================

# SEC asks every script for a User-Agent with a contact. This generic one works; set SEC_USER_AGENT
# to "Name email@domain" to use your own.
SEC_UA_DEFAULT = "sigmaresearch research-script admin@example.com"
SEC_FACTS = ("Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax", "NetIncomeLoss", "Assets",
             "Liabilities", "StockholdersEquity", "CashAndCashEquivalentsAtCarryingValue", "EarningsPerShareDiluted")


def _sec_headers():
    return {"User-Agent": os.environ.get("SEC_USER_AGENT") or SEC_UA_DEFAULT}


def parse_sec_search(doc):
    """efts.sec.gov full-text search hits -> one item per filed document."""
    out = []
    for h in (doc.get("hits") or {}).get("hits", []):
        s, (adsh, _, fname) = h.get("_source") or {}, (h.get("_id") or "").partition(":")
        cik = (s.get("ciks") or ["0"])[0].lstrip("0")
        url = f"https://www.sec.gov/Archives/edgar/data/{cik}/{adsh.replace('-', '')}/{fname}"
        name = (s.get("display_names") or [""])[0]
        out.append(item("sec", url, f"{s.get('form')} {name}".strip(), s.get("file_description") or s.get("file_type") or "",
                        None, s.get("file_date"), "", "sec.gov/" + re.sub(r"\s*\(.*$", "", name), "filing",
                        "full-text search hit; the matching passage is in the document", form=s.get("form"),
                        period=s.get("period_ending")))
    return out


def parse_sec_facts(doc, cik):
    """data.sec.gov companyfacts -> one item per headline concept: its latest 10-K or 10-Q value."""
    gaap = (doc.get("facts") or {}).get("us-gaap") or {}
    name, out = doc.get("entityName", ""), []
    for concept in SEC_FACTS:
        units = (gaap.get(concept) or {}).get("units") or {}
        vals = [{**v, "unit": u} for u, vs in units.items() for v in vs if v.get("form") in ("10-K", "10-Q")]
        if not vals:
            continue
        v = max(vals, key=lambda v: (v.get("end", ""), v.get("filed", "")))
        out.append(item("sec", f"https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK={cik}&type=10-K",
                        f"{name}: {concept}", f"{concept} = {v['val']:,} {v['unit']} for the period ending {v.get('end')} "
                        f"({v.get('form')} FY{v.get('fy')} {v.get('fp')}, accession {v.get('accn')})", None, v.get("filed"),
                        "", "sec.gov/" + name, "fact", "XBRL company facts (data.sec.gov), as filed",
                        concept=concept, value=v["val"], unit=v["unit"], end=v.get("end")))
    return out


def read_sec(target, limit=10, depth=3, threads=0):
    """A ticker (AAPL) or CIK (320193) reads that company's XBRL facts; anything else is an EDGAR full-text search."""
    h, t, gaps = _sec_headers(), target.strip(), []
    m = re.fullmatch(r"(?i)(?:cik)?(\d{1,10})", t)
    cik = m.group(1).lstrip("0") if m else ""
    if not cik and re.fullmatch(r"[A-Za-z][A-Za-z.\-]{0,5}", t):
        r = core.get("https://www.sec.gov/files/company_tickers.json", h)
        if r.ok:
            cik = next((str(c["cik_str"]) for c in r.json().values() if c.get("ticker", "").upper() == t.upper()), "")
        else:
            gaps.append(_blocked("sec.gov tickers", r))
    if cik:
        r = core.get(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{int(cik):010d}.json", h)
        if r.ok:
            return _result(parse_sec_facts(r.json(), cik), gaps, "xbrl")
        gaps.append(_blocked("data.sec.gov companyfacts", r))
    r = core.get(f"https://efts.sec.gov/LATEST/search-index?q={_q(t)}", h)
    if not r.ok:
        return _result([], gaps + [_blocked("efts.sec.gov", r)], "full-text")
    return _result(parse_sec_search(r.json())[:limit], gaps, "full-text")


# ============================ DeepSeek Search & Web Tools ============================

DEEPSEEK_SEARCH_URL = "https://api.deepseek.com/v1/tools/search"
DEEPSEEK_CHAT_URL = "https://api.deepseek.com/chat/completions"
DEEPSEEK_MODEL = "deepseek-flash"
_URL_RE = re.compile(r"https?://[^\s)\]>\"'`]+")


def _deepseek_headers():
    key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    if not key:
        return None
    return {"Authorization": f"Bearer {key}"}


def parse_deepseek_search(doc, platform="web"):
    """POST /v1/tools/search JSON -> normalized items."""
    out = []
    for r in (doc.get("results") or []):
        url = (r.get("url") or "").strip()
        if not url:
            continue
        is_x = bool(re.search(r"https?://(?:www\.)?(?:x|twitter)\.com/", url))
        kind = "post" if (is_x and "/status/" in url) else "page"
        site = r.get("site_name") or urllib.parse.urlsplit(url).hostname or platform
        text = r.get("snippet") or r.get("summary") or r.get("content") or ""
        out.append(item(platform, url, r.get("title") or "", text, None, r.get("date") or "", "",
                        site, kind, "snippet (DeepSeek Search)",
                        authority=r.get("authority"), rerank_score=r.get("rerank_score")))
    return out


def read_deepseek_search(target, limit=10, depth=3, threads=0, platform="web"):
    """Zero-login web or X search via DeepSeek POST /v1/tools/search (requires DEEPSEEK_API_KEY)."""
    headers = _deepseek_headers()
    if not headers:
        return _result([], ["DEEPSEEK_API_KEY is not set; set it to use DeepSeek Search"], "deepseek-search")
    q = (target or "").strip()
    if not q:
        return _result([], ["empty search query"], "deepseek-search")
    count = min(max(int(limit or 10), 1), 20)
    r = core.post_json(DEEPSEEK_SEARCH_URL, {"query": q, "count": count, "need_content": False}, headers, timeout=30)
    if not r.ok:
        return _result([], [_blocked("deepseek-search", r)], "deepseek-search")
    try:
        items = parse_deepseek_search(r.json(), platform=platform)[:count]
    except ValueError:
        return _result([], ["deepseek-search: invalid JSON response"], "deepseek-search")
    return _result(items, [], "deepseek-search")


def parse_deepseek_web_tools(doc, target, mode="search"):
    """/chat/completions response using deepseek_web_search / deepseek_read_url -> normalized item."""
    msg = ((doc.get("choices") or [{}])[0].get("message") or {})
    content = (msg.get("content") or "").strip()
    if not content:
        return []
    tool_use = (doc.get("usage") or {}).get("server_tool_use") or {}
    cited = list(dict.fromkeys(u.rstrip(".,;:") for u in _URL_RE.findall(content)))[:12]
    is_url = mode == "url"
    url = target.strip() if is_url else (cited[0] if cited else DEEPSEEK_CHAT_URL)
    title = f"Read URL: {target.strip()}" if is_url else f"DeepSeek web research: {target.strip()}"
    scope = "URL read (deepseek_read_url)" if is_url else "deep search synthesis (deepseek_web_search + deepseek_read_url)"
    return [item("web", url, title, content, None, "", "", "deepseek-web-tools",
                 "page" if is_url else "synthesis", scope, tool_use=tool_use, cited_urls=cited)]


def read_deepseek_web_tools(target, limit=10, depth=3, threads=0):
    """Deep search or URL read via DeepSeek web_tools (requires DEEPSEEK_API_KEY; tool calls billed at token rate only)."""
    headers = _deepseek_headers()
    if not headers:
        return _result([], ["DEEPSEEK_API_KEY is not set; set it to use DeepSeek web_tools"], "deepseek-web-tools")
    t = (target or "").strip()
    if not t:
        return _result([], ["empty query or URL"], "deepseek-web-tools")
    is_url = bool(re.match(r"^https?://\S+$", t))
    mode = "url" if is_url else "search"
    tools = [{"type": "deepseek_read_url"}] if is_url else [{"type": "deepseek_web_search"}, {"type": "deepseek_read_url"}]
    prompt = (f"Read {t} and summarize the key facts, numbers, and dates concisely with exact quotes."
              if is_url else f"Research and answer with exact cited source URLs: {t}")
    body = {
        "model": os.environ.get("DEEPSEEK_MODEL") or DEEPSEEK_MODEL,
        "thinking": {"type": "disabled" if is_url else "enabled"},
        "tools": tools,
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 2000,
    }
    r = core.post_json(DEEPSEEK_CHAT_URL, body, headers, timeout=120)
    if not r.ok:
        return _result([], [_blocked("deepseek-web-tools", r)], "deepseek-web-tools")
    try:
        items = parse_deepseek_web_tools(r.json(), t, mode=mode)
    except ValueError:
        return _result([], ["deepseek-web-tools: invalid JSON response"], "deepseek-web-tools")
    gaps = [] if items else ["deepseek-web-tools: empty answer"]
    return _result(items, gaps, "deepseek-web-tools")


READERS = {"reddit": read_reddit, "hn": read_hn, "github": read_github, "stackoverflow": read_stackoverflow,
           "youtube": read_youtube, "x": read_x, "arxiv": read_arxiv, "sec": read_sec,
           "web": read_deepseek_search, "dsweb": read_deepseek_web_tools}
ALIASES = {"so": "stackoverflow", "yt": "youtube", "hackernews": "hn", "twitter": "x", "gh": "github", "edgar": "sec",
           "deepseek": "web", "deep": "dsweb", "deepsearch": "dsweb"}

# One fixed query per platform for the self-test; pass = at least N items parsed.
SELFTEST = {"reddit": ("r/programming python", 3), "hn": ("sqlite", 3), "github": ("yt-dlp/yt-dlp", 3),
            "stackoverflow": ("python asyncio", 3), "youtube": ("https://www.youtube.com/watch?v=jNQXAC9IVRw", 2),
            "x": ("https://x.com/jack/status/20", 1), "arxiv": ("attention transformer", 3), "sec": ("AAPL", 3)}
