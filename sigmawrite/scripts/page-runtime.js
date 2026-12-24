/* SigmaWrite page runtime — behavior only, zero CSS or layout assumptions.
 * Embed inline inside any custom-designed offline board or Amazon memo:
 *   SigmaPage.board({ title, suffix })
 *   SigmaPage.memo({ title })
 * Compatible with v0.38.0 localStorage keys and draft schemas.
 */
(function (root) {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const all = (el, sel) => Array.from((el || document).querySelectorAll(sel));
  const one = (el, sel) => (el || document).querySelector(sel);
  const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
  const writeVerified = (k, val) => {
    try { localStorage.setItem(k, val); return localStorage.getItem(k) === val; } catch { return false; }
  };
  const isTextTarget = (t) => t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && !/^(radio|checkbox|button|submit|reset)$/i.test(t.type || "")));

  function wireTheme(key, btn) {
    if (!btn) return;
    const apply = (mode) => {
      if (mode === "dark" || mode === "light") document.documentElement.setAttribute("data-theme", mode);
      else document.documentElement.removeAttribute("data-theme");
      const dark = mode === "dark" || (!mode && typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      if (btn.hasAttribute("data-sw-theme-label")) btn.textContent = dark ? "Light mode" : "Dark mode";
    };
    try { apply(localStorage.getItem(key)); } catch { apply(null); }
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const sys = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      const next = cur ? (cur === "dark" ? "light" : "dark") : (sys ? "light" : "dark");
      apply(next);
      try { localStorage.setItem(key, next); } catch {}
    });
  }

  function copyWithFallback(text, btn, copiedLabel, fallbackEl, onFallback) {
    const base = btn ? btn.textContent : "";
    const done = () => {
      if (fallbackEl) fallbackEl.style.display = "none";
      if (!btn) return;
      btn.textContent = copiedLabel;
      setTimeout(() => { btn.textContent = base; }, 1600);
    };
    const fb = () => {
      if (fallbackEl) {
        fallbackEl.style.display = "block";
        fallbackEl.value = text;
        if (fallbackEl.focus) fallbackEl.focus();
        if (fallbackEl.select) fallbackEl.select();
      }
      if (onFallback) onFallback();
    };
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fb);
      } else fb();
    } catch { fb(); }
  }

  function board(opts) {
    const cfg = opts || {};
    const title = cfg.title || document.title || "Status board";
    const suffix = cfg.suffix ?? "";
    const KEY = "sigmawritegui:" + title;
    const cards = all(document, "[data-sw-card]");
    const general = one(document, "[data-sw-general]");
    const hide = one(document, "[data-sw-hide]");
    const status = one(document, "[data-sw-status]");
    const copyBtn = one(document, "[data-sw-copy]");
    const fallback = one(document, "[data-sw-fallback]");
    const counters = all(document, "[data-sw-count]");
    const bars = all(document, "[data-sw-progress]");

    if (one(document, "head") && !one(document, "#sw-hide-rule")) {
      const st = document.createElement("style");
      st.id = "sw-hide-rule";
      st.textContent = "body[data-sw-hide-read] [data-sw-card][data-sw-is-read]:not(:focus-within){display:none}";
      one(document, "head").appendChild(st);
    }
    wireTheme("sigmawritegui:theme", one(document, "[data-sw-theme]"));

    const getChk = (c) => one(c, "[data-sw-read]") || one(c, 'input[type="checkbox"]');
    const getNote = (c) => one(c, "[data-sw-note]") || one(c, "textarea");
    const getRadios = (c) => all(c, 'input[type="radio"]');

    cards.forEach((c) => {
      if (!c.hasAttribute("tabindex")) c.tabIndex = 0;
      getRadios(c).forEach((r) => {
        if (r.hasAttribute("data-sw-rec") && !r.value.endsWith(" \u2605")) r.value += " \u2605";
      });
      const pBtn = one(c, "[data-sw-copy-prompt]");
      if (pBtn) {
        const pEl = one(c, "[data-sw-prompt]");
        const raw = (pEl && (pEl.getAttribute("data-sw-prompt") || pEl.textContent)) || pBtn.getAttribute("data-sw-copy-prompt") || "";
        const full = raw.endsWith(suffix) ? raw : raw + suffix;
        pBtn.addEventListener("click", () => copyWithFallback(full, pBtn, "Copied", fallback));
      }
    });

    const mark = (c, on) => {
      const chk = getChk(c);
      if (chk && on !== undefined) chk.checked = !!on;
      const isRead = chk ? chk.checked : !!on;
      c.classList.toggle("read", isRead);
      if (isRead) c.setAttribute("data-sw-is-read", "1");
      else c.removeAttribute("data-sw-is-read");
    };

    const snapshot = () => {
      const out = { any: general ? general.value : "", c: {} };
      cards.forEach((c) => {
        const id = c.getAttribute("data-sw-card");
        const chk = getChk(c);
        const note = getNote(c);
        out.c[id] = {
          r: !!(chk && chk.checked),
          t: note ? note.value : "",
          v: getRadios(c).filter((r) => r.checked).map((r) => r.name + "=" + r.value),
        };
      });
      return out;
    };

    const save = () => {
      const ok = writeVerified(KEY, JSON.stringify(snapshot()));
      if (status) {
        status.textContent = ok ? "saved " + new Date().toLocaleTimeString() : "NOT SAVED on this page: copy your answers before you leave it";
        status.classList.toggle("warn", !ok);
        if (ok) status.removeAttribute("data-sw-warn");
        else status.setAttribute("data-sw-warn", "1");
      }
      return ok;
    };

    const update = (skipSave) => {
      const readN = cards.filter((c) => c.hasAttribute("data-sw-is-read")).length;
      const label = readN + " of " + cards.length + " read";
      counters.forEach((el) => { el.textContent = label; });
      const pct = cards.length ? Math.round((readN / cards.length) * 100) : 0;
      bars.forEach((el) => { el.style.width = pct + "%"; });
      if (!skipSave) save();
    };

    // Restore saved draft (supports both v0.38.0 and current boards by title + card id)
    const saved = readJson(KEY);
    if (saved) {
      if (general && typeof saved.any === "string") general.value = saved.any;
      cards.forEach((c) => {
        const s = saved.c && saved.c[c.getAttribute("data-sw-card")];
        if (!s) return;
        mark(c, !!s.r);
        const note = getNote(c);
        if (note && typeof s.t === "string") note.value = s.t;
        const vals = Array.isArray(s.v) ? s.v : [];
        const radios = getRadios(c);
        let matched = 0;
        radios.forEach((r) => {
          if (vals.includes(r.name + "=" + r.value)) { r.checked = true; matched++; }
        });
        if (!matched && vals.length) {
          const suffixes = vals.map((entry) => entry.slice(entry.indexOf("=") + 1));
          radios.forEach((r) => { if (suffixes.includes(r.value)) r.checked = true; });
        }
      });
    }

    cards.forEach((c) => {
      const chk = getChk(c);
      if (chk) chk.addEventListener("change", () => { mark(c); update(false); });
      c.addEventListener("input", (e) => { if (e.target !== chk) { mark(c, true); update(false); } });
      c.addEventListener("change", (e) => { if (e.target !== chk) { mark(c, true); update(false); } });
    });
    if (general) general.addEventListener("input", save);
    if (hide) {
      hide.addEventListener("change", () => {
        if (hide.checked) document.body.setAttribute("data-sw-hide-read", "1");
        else document.body.removeAttribute("data-sw-hide-read");
        document.body.classList.toggle("hide-read", hide.checked);
      });
    }

    const formatReply = () => {
      const R = [], U = [], L = [];
      cards.forEach((c) => {
        const id = c.getAttribute("data-sw-card");
        (c.hasAttribute("data-sw-is-read") ? R : U).push(id);
        const picks = getRadios(c).filter((r) => r.checked).map((r) => r.value);
        const note = (getNote(c)?.value || "").trim();
        if (note) picks.push("\u201c" + note + "\u201d");
        if (picks.length) L.push(id + ": " + picks.join(" | "));
      });
      const g = (general?.value || "").trim();
      return "EASYTALK REPLY: " + title
        + "\nNot read (bring back next board): " + (U.join(", ") || "none")
        + "\nRead: " + (R.join(", ") || "none")
        + "\n" + (L.join("\n") || "(no answers or comments)")
        + (g ? "\nGeneral: " + g : "");
    };

    if (copyBtn) copyBtn.addEventListener("click", () => copyWithFallback(formatReply(), copyBtn, "Copied", fallback));

    document.addEventListener("keydown", (e) => {
      const k = e.key, tg = e.target;
      const card = tg && tg.closest ? tg.closest("[data-sw-card]") : null;
      if ((e.ctrlKey || e.metaKey) && k === "Enter") { e.preventDefault(); if (copyBtn) copyBtn.click(); return; }
      if (isTextTarget(tg)) {
        if (k === "Escape") { e.preventDefault(); (card || copyBtn)?.focus(); }
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (k === "j" || k === "k") {
        e.preventDefault();
        const vis = cards.filter((x) => x.offsetParent !== null);
        const idx = vis.indexOf(card);
        const next = vis[Math.max(0, Math.min(vis.length - 1, k === "j" ? idx + 1 : idx - 1))];
        if (next) { next.focus(); if (next.scrollIntoView) next.scrollIntoView({ block: "nearest" }); }
        return;
      }
      if (k === "g") { e.preventDefault(); if (general) general.focus(); return; }
      if (!card) return;
      if (k === "x") { e.preventDefault(); mark(card, !card.hasAttribute("data-sw-is-read")); update(false); }
      else if (k === "e" || (k === "Enter" && tg === card)) { e.preventDefault(); const n = getNote(card); if (n) n.focus(); }
      else if (k === "c") { e.preventDefault(); const b = one(card, "[data-sw-copy-prompt]"); if (b) b.click(); }
      else if (/^[1-9]$/.test(k)) {
        const r = getRadios(card)[Number(k) - 1];
        if (r) { e.preventDefault(); r.checked = true; mark(card, true); update(false); }
      }
    });

    update(false);
    return { formatReply, save, snapshot };
  }

  function memo(opts) {
    const cfg = opts || {};
    const title = cfg.title || document.title.replace(/\s+[—-]\s+Decision Memo$/, "") || "Decision Memo";
    const STORE_KEY = "sigmamemo:" + title;
    const THEME_KEY = "sigmamemo:theme";
    const cards = all(document, "[data-sw-option]");
    const radios = all(document, 'input[type="radio"][name="memo-choice"]');
    const notes = one(document, "[data-sw-notes]");
    const readout = one(document, "[data-sw-readout]");
    const status = one(document, "[data-sw-status]");
    const copyBtn = one(document, "[data-sw-copy]");
    const fallback = one(document, "[data-sw-fallback]");
    const printBtn = one(document, "[data-sw-print]");

    wireTheme(THEME_KEY, one(document, "[data-sw-theme]"));
    if (printBtn) printBtn.addEventListener("click", () => { if (typeof window !== "undefined" && window.print) window.print(); });

    const metaOf = (rank) => {
      const card = cards.find((c) => c.getAttribute("data-sw-option") === String(rank));
      const r = radios.find((x) => x.value === String(rank));
      return {
        rank: String(rank),
        title: (card && card.getAttribute("data-sw-title")) || (r && r.getAttribute("data-sw-title")) || "",
        recommended: (card && card.hasAttribute("data-sw-rec")) || (r && r.hasAttribute("data-sw-rec")) || false,
      };
    };
    const recRank = (radios.find((r) => metaOf(r.value).recommended)?.value) || "1";

    const selected = () => (radios.find((r) => r.checked)?.value) || recRank;
    const setStatus = (msg, warn) => {
      if (!status) return;
      status.textContent = msg;
      status.classList.toggle("warn", !!warn);
      if (warn) status.setAttribute("data-sw-warn", "1");
      else status.removeAttribute("data-sw-warn");
    };

    const formatDecision = () => {
      const rank = selected();
      const text = (notes?.value || "").trim();
      if (rank === "5") {
        if (!text) return null;
        return "MEMO DECISION: " + title + "\nChoice: #5 \u2014 Custom Decision\nNotes / Tweaks: " + text;
      }
      const m = metaOf(rank);
      const label = "#" + rank + (m.title ? " \u2014 " + m.title : "") + (rank === recRank ? " (Recommended)" : "");
      return "MEMO DECISION: " + title + "\nChoice: " + label + (text ? "\nNotes / Tweaks: " + text : "");
    };

    const update = (skipSave) => {
      const rank = selected();
      const m = metaOf(rank);
      if (readout) {
        readout.textContent = rank === "5"
          ? "Selected: #5 \u2014 Custom Decision"
          : "Selected: #" + rank + (m.title ? " \u2014 " + m.title : "") + (rank === recRank ? " \u2605" : "");
      }
      if (skipSave) return true;
      const ok = writeVerified(STORE_KEY, JSON.stringify({ choice: rank, notes: notes ? notes.value : "" }));
      setStatus(ok ? "Draft saved " + new Date().toLocaleTimeString() : "Draft not saved in this frame \u2014 copy before closing", !ok);
      return ok;
    };

    // Restore saved draft (exact v0.38.0 key & {choice, notes} schema)
    const saved = readJson(STORE_KEY);
    if (saved) {
      const target = radios.find((r) => r.value === String(saved.choice));
      if (target) target.checked = true;
      if (notes && typeof saved.notes === "string") notes.value = saved.notes;
    } else {
      const def = radios.find((r) => r.value === recRank);
      if (def && !radios.some((r) => r.checked)) def.checked = true;
    }

    cards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target && /^(INPUT|TEXTAREA|BUTTON|A|LABEL)$/i.test(e.target.tagName)) return;
        const r = one(card, 'input[type="radio"][name="memo-choice"]');
        if (r) { r.checked = true; update(false); }
      });
    });
    radios.forEach((r) => r.addEventListener("change", () => update(false)));
    if (notes) notes.addEventListener("input", () => update(false));

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = formatDecision();
        if (!text) {
          setStatus("Enter your custom decision in #5 before copying", true);
          if (notes) notes.focus();
          return;
        }
        copyWithFallback(text, copyBtn, "Copied Decision", fallback, () => setStatus("Press Ctrl+C (Cmd+C on Mac) to copy the selected decision", true));
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); if (copyBtn) copyBtn.click(); return; }
      if (isTextTarget(e.target)) return;
      if (!e.altKey && !e.ctrlKey && !e.metaKey && /^[1-5]$/.test(e.key)) {
        const r = radios.find((x) => x.value === e.key);
        if (r) {
          e.preventDefault();
          r.checked = true;
          update(false);
          if (e.key === "5" && notes) notes.focus();
        }
      }
    });

    update(true);
    let canStore = false;
    try {
      const k = "__sw_probe__";
      localStorage.setItem(k, "1");
      canStore = localStorage.getItem(k) === "1";
      localStorage.removeItem(k);
    } catch {}
    if (!canStore) setStatus("Draft not saved in this frame \u2014 copy before closing", true);
    return { formatDecision, update };
  }

  // Author's check, run in a browser before delivery: SVG labels cut off or on top of each other, and sideways scroll.
  function check() {
    const problems = [];
    if (document.documentElement.scrollWidth > window.innerWidth) problems.push("page scrolls sideways");
    all(document, "svg").forEach((svg) => {
      const box = svg.getBoundingClientRect();
      const labels = all(svg, "text").map((t) => ({ s: t.textContent.trim(), b: t.getBoundingClientRect() })).filter((l) => l.b.width);
      labels.forEach(({ s, b }, i) => {
        if (b.left < box.left - 1 || b.right > box.right + 1 || b.top < box.top - 1 || b.bottom > box.bottom + 1) problems.push("cut off: " + s);
        labels.slice(i + 1).forEach((o) => {
          if (Math.min(b.right, o.b.right) - Math.max(b.left, o.b.left) > 1 && Math.min(b.bottom, o.b.bottom) - Math.max(b.top, o.b.top) > 1) problems.push("overlap: " + s + " / " + o.s);
        });
      });
    });
    return problems;
  }

  root.SigmaPage = { board, memo, check, esc };
})(typeof globalThis !== "undefined" ? globalThis : window);
