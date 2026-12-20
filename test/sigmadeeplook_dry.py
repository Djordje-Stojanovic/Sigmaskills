"""Offline check of SigmaDeepLook optional DeepSeek OCR helpers and network guard."""
import io
import json
import os
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
from pathlib import Path

sys.dont_write_bytecode = True
SCRIPTS = Path(__file__).resolve().parent.parent / "sigmadeeplook" / "scripts"
sys.path.insert(0, str(SCRIPTS))
import dl_ocr  # noqa: E402

body, ctype = dl_ocr.multipart_body({"purpose": "text_recognition"}, {"file": ("p.png", b"PNGDATA", "image/png")}, boundary="BND")
assert ctype == "multipart/form-data; boundary=BND", ctype
assert b'name="purpose"\r\n\r\ntext_recognition\r\n' in body
assert b'filename="p.png"\r\nContent-Type: image/png\r\n\r\nPNGDATA\r\n' in body

parsed = dl_ocr.parse_deepseek_ocr({"pages": [{"text": "<|ref|>table<|/ref|><|det|>[[0,0,10,10]]<|/det|>\n<table border=1><tr><td>ČŠŽ äöüß</td></tr></table>"}]})
assert "<table border=1><tr><td>ČŠŽ äöüß</td></tr></table>" in parsed, parsed
assert "<|ref|>" not in parsed and "<|det|>" not in parsed, parsed

with tempfile.TemporaryDirectory() as td:
    img = Path(td) / "sample.png"
    img.write_bytes(b"\x89PNG\r\n\x1a\n")
    orig_key = os.environ.pop("DEEPSEEK_API_KEY", None)
    orig_open = urllib.request.urlopen
    try:
        txt, err = dl_ocr.deepseek_ocr_file(img)
        assert txt is None and "DEEPSEEK_API_KEY" in err, (txt, err)

        os.environ["DEEPSEEK_API_KEY"] = "ds-ocr-secret-test"
        class _Resp:
            def __enter__(self): return self
            def __exit__(self, *a): return False
            def read(self): return json.dumps({"pages": [{"text": "<table><tr><td>123</td></tr></table>"}]}).encode("utf-8")
        def _fake_ok(req, timeout=None):
            assert req.full_url == dl_ocr.DEEPSEEK_OCR_URL
            assert req.get_header("Authorization") == "Bearer ds-ocr-secret-test"
            return _Resp()
        urllib.request.urlopen = _fake_ok
        txt, err = dl_ocr.deepseek_ocr_file(img)
        assert err is None and txt == "<table><tr><td>123</td></tr></table>", (txt, err)

        def _fake_401(req, timeout=None):
            raise urllib.error.HTTPError(req.full_url, 401, "Unauthorized", {}, io.BytesIO(b"nope"))
        urllib.request.urlopen = _fake_401
        txt, err = dl_ocr.deepseek_ocr_file(img)
        assert txt is None and "401" in err and "ds-ocr-secret-test" not in err, (txt, err)

        r = subprocess.run([sys.executable, str(SCRIPTS / "look.py"), str(img), "--ocr-engine", "deepseek"], capture_output=True, text=True)
        assert r.returncode == 2 and "--allow-network" in r.stderr, (r.returncode, r.stdout, r.stderr)
    finally:
        urllib.request.urlopen = orig_open
        if orig_key is None:
            os.environ.pop("DEEPSEEK_API_KEY", None)
        else:
            os.environ["DEEPSEEK_API_KEY"] = orig_key

print("sigmadeeplook dry: ok")
