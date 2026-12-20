"""Optional DeepSeek OCR client (/v1/tools/ocr). Stdlib only, opt-in via --ocr-engine deepseek --allow-network.

Never called unless explicitly requested. Reads DEEPSEEK_API_KEY from the environment and never prints or logs it.
"""
import json
import os
import re
import urllib.error
import urllib.request
import uuid
from pathlib import Path

DEEPSEEK_OCR_URL = "https://api.deepseek.com/v1/tools/ocr"
_MIME = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".pdf": "application/pdf",
}
_OCR_MARKER_RE = re.compile(r"<\|/?(?:ref|det|box|grounding)\|>(?:\[\[.*?\]\])?", re.S)


def multipart_body(fields, files, boundary=None):
    """Build (body_bytes, content_type_header) for multipart/form-data."""
    b = boundary or ("----sigmadeeplook-" + uuid.uuid4().hex)
    parts = []
    for k, v in (fields or {}).items():
        parts.append(
            f"--{b}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8")
        )
    for k, (fname, data, ctype) in (files or {}).items():
        parts.append(
            f"--{b}\r\nContent-Disposition: form-data; name=\"{k}\"; filename=\"{fname}\"\r\n"
            f"Content-Type: {ctype}\r\n\r\n".encode("utf-8")
            + data
            + b"\r\n"
        )
    parts.append(f"--{b}--\r\n".encode("utf-8"))
    return b"".join(parts), f"multipart/form-data; boundary={b}"


def parse_deepseek_ocr(doc):
    """Extract OCR text from DeepSeek /v1/tools/ocr JSON; preserves HTML <table> and diacritics, strips layout tokens."""
    texts = []
    for p in (doc.get("pages") or []):
        cleaned = _OCR_MARKER_RE.sub("", p.get("text") or "").strip()
        if cleaned:
            texts.append(cleaned)
    return "\n\n".join(texts)


def deepseek_ocr_file(path, purpose="text_recognition", timeout=90):
    """POST a single image or PDF page to DeepSeek OCR. Returns (text, error_or_None)."""
    key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    if not key:
        return None, "DEEPSEEK_API_KEY is not set"
    p = Path(path)
    try:
        data = p.read_bytes()
    except OSError as e:
        return None, f"cannot read {p.name}: {type(e).__name__}"
    ctype = _MIME.get(p.suffix.lower(), "application/octet-stream")
    body, content_type = multipart_body({"purpose": purpose}, {"file": (p.name, data, ctype)})
    req = urllib.request.Request(
        DEEPSEEK_OCR_URL,
        data=body,
        headers={"Authorization": f"Bearer {key}", "Content-Type": content_type},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            doc = json.loads(r.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        return None, f"deepseek-ocr HTTP {e.code}"
    except (OSError, ValueError) as e:
        return None, f"deepseek-ocr {type(e).__name__}"
    text = parse_deepseek_ocr(doc)
    if not text:
        return None, "deepseek-ocr returned empty text"
    return text, None
