"""Optional DeepSeek Files API client (/files + deepseek-flash chat). Stdlib only.

Default Q&A path (`--doc-engine auto`) for long documents (>= 20 pages or >= 500 KB) when `--allow-network` and
`DEEPSEEK_API_KEY` are set. Automatically deletes single-shot uploads unless `--keep-file` is passed, and reuses
cached or explicit `--file-id` handles across questions. Reads `DEEPSEEK_API_KEY` from the environment and never
prints or logs it.
"""
import json
import os
import re
import time
import urllib.error
import urllib.request
from pathlib import Path

import dl_core as core
import dl_ocr
import dl_util as U

DEEPSEEK_FILES_URL = "https://api.deepseek.com/files"
DEEPSEEK_CHAT_URL = "https://api.deepseek.com/chat/completions"
DEFAULT_MODEL = "deepseek-flash"
DEFAULT_TTL = 3600
MIN_TTL = 3600
MAX_TTL = 2592000
UPLOAD_TIMEOUT = 240
CHAT_TIMEOUT = 180
LONG_DOC_PAGES = 20
LONG_DOC_BYTES = 500_000

_PARSE_MIME = {
    ".pdf": "application/pdf",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".ppt": "application/vnd.ms-powerpoint",
    ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
}
_USER_DATA_MIME = {
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".xls": "application/vnd.ms-excel",
    ".epub": "application/epub+zip",
    ".mobi": "application/x-mobipocket-ebook",
    ".txt": "text/plain",
    ".md": "text/markdown",
    ".csv": "text/csv",
    ".json": "application/json",
}
_IMAGE_MIME = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".bmp": "image/bmp",
    ".tiff": "image/tiff",
    ".tif": "image/tiff",
}
LONG_DOC_EXTS = set(_PARSE_MIME) | {".xlsx", ".xls", ".epub", ".mobi"}


def purpose_for(path, rich_layout=False):
    """Return (purpose, mime_type, max_bytes) for a file supported by DeepSeek Files API, else (None, None, 0)."""
    ext = Path(path).suffix.lower()
    if ext in _PARSE_MIME:
        return ("rich_layout_recognition" if rich_layout else "text_recognition"), _PARSE_MIME[ext], 100 << 20
    if ext in _USER_DATA_MIME:
        return "user_data", _USER_DATA_MIME[ext], 32 << 20
    if ext in _IMAGE_MIME:
        return ("rich_layout_recognition" if rich_layout else "text_recognition"), _IMAGE_MIME[ext], 64 << 20
    return None, None, 0


def quick_pdf_pages(path, no_tools=False):
    """Fast page count for a PDF (PyMuPDF if available, else stdlib /Type /Page scan). -> int or None."""
    p = Path(path)
    if p.suffix.lower() != ".pdf" or not p.is_file():
        return None
    if not no_tools and core.have_module("fitz"):
        try:
            fitz = core.quiet_import("fitz")
            with fitz.open(str(p)) as doc:
                if doc.page_count > 0:
                    return int(doc.page_count)
        except Exception:
            pass
    try:
        with open(p, "rb") as fh:
            data = fh.read(16 << 20)
        return len(re.findall(rb"/Type\s*/Page(?![s\w])", data))
    except OSError:
        return None


def is_long_document(path, pages=None, size=None, no_tools=False):
    """True when `path` is a supported document at or above the long-document threshold and within API size limits."""
    p = Path(path)
    if not p.is_file() or p.suffix.lower() not in LONG_DOC_EXTS:
        return False
    purpose, _, max_bytes = purpose_for(p)
    if not purpose:
        return False
    try:
        sz = p.stat().st_size if size is None else int(size)
    except OSError:
        return False
    if sz <= 0 or sz > max_bytes:
        return False
    if sz >= LONG_DOC_BYTES:
        return True
    pg = pages if pages is not None else quick_pdf_pages(p, no_tools=no_tools)
    return pg is not None and pg >= LONG_DOC_PAGES


def should_use_deepseek_files(path, opts, pages=None, size=None):
    """Decide whether `--ask` should route through DeepSeek Files API. -> (bool, reason)."""
    engine = getattr(opts, "doc_engine", "auto")
    if engine == "local" or getattr(opts, "no_tools", False):
        return False, "local"
    if not getattr(opts, "allow_network", False):
        return False, "offline"
    if getattr(opts, "file_id", None):
        return True, "file-id"
    if engine == "deepseek-files":
        purpose, _, _ = purpose_for(path, getattr(opts, "rich_layout", False))
        return (True, "explicit") if purpose else (False, "unsupported-type")
    if not os.environ.get("DEEPSEEK_API_KEY", "").strip():
        return False, "no-api-key"
    if is_long_document(path, pages=pages, size=size, no_tools=getattr(opts, "no_tools", False)):
        return True, "long-document-default"
    return False, "short-document"


def _safe_filename(path):
    name = re.sub(r'["\r\n\\]', "_", Path(path).name).strip() or "document"
    raw = name.encode("utf-8", "replace")
    if len(raw) > 255:
        stem, suf = Path(name).stem, Path(name).suffix[:20]
        name = stem[:120] + suf
    return name


def _api_key():
    key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    return key or None


def upload_file(path, purpose=None, rich_layout=False, ttl=DEFAULT_TTL, timeout=UPLOAD_TIMEOUT):
    """Upload and parse a file via POST /files (`purpose` always sent before `file`). -> (file_obj, error)."""
    key = _api_key()
    if not key:
        return None, "DEEPSEEK_API_KEY is not set"
    p = Path(path)
    auto_purpose, ctype, max_bytes = purpose_for(p, rich_layout=rich_layout)
    chosen = purpose or auto_purpose
    if not chosen or not ctype:
        return None, f"unsupported file type for DeepSeek Files API: {p.suffix or '(none)'}"
    try:
        sz = p.stat().st_size
    except OSError as e:
        return None, f"cannot stat {p.name}: {type(e).__name__}"
    if sz <= 0:
        return None, f"empty file: {p.name}"
    if sz > max_bytes:
        return None, f"{p.name} exceeds DeepSeek Files API size limit ({core.human(max_bytes)})"
    try:
        data = p.read_bytes()
    except OSError as e:
        return None, f"cannot read {p.name}: {type(e).__name__}"
    fields = {"purpose": chosen}
    if ttl is not None:
        sec = max(MIN_TTL, min(MAX_TTL, int(ttl)))
        fields["expires_after[anchor]"] = "created_at"
        fields["expires_after[seconds]"] = str(sec)
    body, content_type = dl_ocr.multipart_body(fields, {"file": (_safe_filename(p), data, ctype)})
    req = urllib.request.Request(
        DEEPSEEK_FILES_URL,
        data=body,
        headers={"Authorization": f"Bearer {key}", "Content-Type": content_type},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            obj = json.loads(r.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        return None, f"deepseek-files upload HTTP {e.code}"
    except (OSError, ValueError) as e:
        return None, f"deepseek-files upload {type(e).__name__}"
    if not isinstance(obj, dict) or not obj.get("id"):
        return None, "deepseek-files upload returned no file id"
    return obj, None


def ask_file(file_id, question, model=DEFAULT_MODEL, reasoning_effort="low", timeout=CHAT_TIMEOUT):
    """Query an uploaded file via POST /chat/completions with `deepseek-flash`. -> (answer_text, usage, error)."""
    key = _api_key()
    if not key:
        return None, None, "DEEPSEEK_API_KEY is not set"
    payload = {
        "model": model,
        "reasoning_effort": reasoning_effort,
        "thinking": {"type": "enabled"},
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "file", "file_id": file_id},
                    {"type": "text", "text": question},
                ],
            }
        ],
    }
    req = urllib.request.Request(
        DEEPSEEK_CHAT_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            doc = json.loads(r.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        return None, None, f"deepseek-files chat HTTP {e.code}"
    except (OSError, ValueError) as e:
        return None, None, f"deepseek-files chat {type(e).__name__}"
    choices = doc.get("choices") if isinstance(doc, dict) else None
    if not choices or not isinstance(choices[0], dict):
        return None, None, "deepseek-files chat returned no choices"
    msg = choices[0].get("message") or {}
    text = (msg.get("content") or "").strip()
    if not text:
        return None, None, "deepseek-files chat returned empty answer"
    return text, doc.get("usage") or {}, None


def delete_file(file_id, timeout=30):
    """DELETE /files/{file_id}. -> (deleted_bool, error)."""
    key = _api_key()
    if not key:
        return False, "DEEPSEEK_API_KEY is not set"
    req = urllib.request.Request(
        f"{DEEPSEEK_FILES_URL}/{file_id}",
        headers={"Authorization": f"Bearer {key}"},
        method="DELETE",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            doc = json.loads(r.read().decode("utf-8", "replace"))
        return bool(isinstance(doc, dict) and doc.get("deleted", True)), None
    except urllib.error.HTTPError as e:
        return False, f"deepseek-files delete HTTP {e.code}"
    except (OSError, ValueError) as e:
        return False, f"deepseek-files delete {type(e).__name__}"


def _cache_path(out):
    return Path(out) / "deepseek_file.json"


def load_cached_file(out, sha, purpose=None, now=None):
    """Return a non-expired cached file_id for (sha, purpose) from the look folder, else None."""
    p = _cache_path(out)
    try:
        rec = json.loads(p.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    if rec.get("sha256") != sha or not rec.get("file_id"):
        return None
    if purpose and rec.get("purpose") and rec.get("purpose") != purpose:
        return None
    exp = rec.get("expires_at")
    t = time.time() if now is None else now
    if exp is not None and float(exp) <= t + 60:
        return None
    return rec["file_id"]


def save_cached_file(out, sha, file_obj):
    p = _cache_path(out)
    p.parent.mkdir(parents=True, exist_ok=True)
    rec = {
        "file_id": file_obj["id"],
        "sha256": sha,
        "purpose": file_obj.get("purpose"),
        "bytes": file_obj.get("bytes"),
        "created_at": file_obj.get("created_at"),
        "expires_at": file_obj.get("expires_at"),
    }
    p.write_text(json.dumps(rec, indent=1), encoding="utf-8")


def run_ask(opts, path, out, sha):
    """Answer `opts.ask` via DeepSeek Files API. Returns (formatted_text, None) on success or (None, error)."""
    q = (opts.ask or "").strip()
    if not q:
        return None, "--ask needs a question"
    rich = bool(getattr(opts, "rich_layout", False))
    purpose, _, _ = purpose_for(path, rich_layout=rich)
    keep = bool(getattr(opts, "keep_file", False))
    ttl = getattr(opts, "file_ttl", DEFAULT_TTL)

    file_id = getattr(opts, "file_id", None)
    file_obj = None
    uploaded_now = False
    state = "reused"

    if not file_id and out is not None and sha:
        cached = load_cached_file(out, sha, purpose=purpose)
        if cached:
            file_id = cached
            state = "reused-cache"

    if not file_id:
        file_obj, err = upload_file(path, purpose=purpose, rich_layout=rich, ttl=ttl)
        if err:
            return None, err
        file_id = file_obj["id"]
        uploaded_now = True

    answer = None
    usage = {}
    ask_err = None
    del_err = None
    try:
        answer, usage, ask_err = ask_file(file_id, q)
    finally:
        if uploaded_now:
            if keep and ask_err is None and out is not None and sha:
                save_cached_file(out, sha, file_obj)
                state = "kept"
            else:
                ok, del_err = delete_file(file_id)
                state = "deleted" if ok else f"delete-failed ({del_err})"

    if ask_err:
        return None, ask_err

    pt = usage.get("prompt_tokens")
    hit = usage.get("prompt_cache_hit_tokens")
    ct = usage.get("completion_tokens")
    meta = [f"deepseek-flash", f"purpose={file_obj.get('purpose') if file_obj else (purpose or 'reused')}", f"file_id={file_id}", f"file={state}"]
    if pt is not None:
        meta.append(f"prompt={pt}")
    if hit is not None:
        meta.append(f"cached={hit}")
    if ct is not None:
        meta.append(f"out={ct}")
    lines = [f"--ask {q!r}", "Engine: deepseek-files (" + ", ".join(meta) + ")", "", answer]
    if del_err:
        lines.append(f"\nWarning: could not delete uploaded file {file_id}: {del_err}")
    body = "\n".join(lines).rstrip("\n")
    return f"{body}\n-- ~{U.est_tokens(body)} tokens\n", None
