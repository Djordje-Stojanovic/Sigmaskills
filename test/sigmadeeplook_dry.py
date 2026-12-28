"""Offline check of SigmaDeepLook optional DeepSeek OCR + Files API helpers and network guards."""
import argparse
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
import dl_files  # noqa: E402
import dl_geo  # noqa: E402
import dl_legacy  # noqa: E402
import dl_media  # noqa: E402
import dl_misc  # noqa: E402
import dl_ocr  # noqa: E402

# --- reader regressions ---
assert dl_legacy._unq(r'"C:\\new\tab"') == "C:\\new\tab"
assert dl_geo.unescape(r"C:\\new\nline") == "C:\\new line"
assert [dl_misc.pyc_version(m) for m in (3310, 3351, 3360, 3379)] == ["3.5 or older", "3.5 or older", "3.6", "3.6"]
facts, probe = {}, dl_media.ffprobe
dl_media.ffprobe = lambda look: {"streams": [{"codec_type": "subtitle"}], "format": {"duration": "2"}}
dl_media.look_video(argparse.Namespace(no_tools=True, fact=facts.__setitem__, flag=lambda *a: None, line=lambda *a: None))
dl_media.ffprobe = probe
assert facts == {"duration": 2.0, "audio_streams": 0, "subtitle_streams": 1}, facts

# --- DeepSeek OCR helpers ---
body, ctype = dl_ocr.multipart_body({"purpose": "text_recognition"}, {"file": ("p.png", b"PNGDATA", "image/png")}, boundary="BND")
assert ctype == "multipart/form-data; boundary=BND", ctype
assert b'name="purpose"\r\n\r\ntext_recognition\r\n' in body
assert b'filename="p.png"\r\nContent-Type: image/png\r\n\r\nPNGDATA\r\n' in body
assert body.index(b'name="purpose"') < body.index(b'name="file"'), "purpose must precede file"

parsed = dl_ocr.parse_deepseek_ocr({"pages": [{"text": "<|ref|>table<|/ref|><|det|>[[0,0,10,10]]<|/det|>\n<table border=1><tr><td>ČŠŽ äöüß</td></tr></table>"}]})
assert "<table border=1><tr><td>ČŠŽ äöüß</td></tr></table>" in parsed, parsed
assert "<|ref|>" not in parsed and "<|det|>" not in parsed, parsed

# --- DeepSeek Files API purpose & threshold checks ---
assert dl_files.purpose_for("report.pdf") == ("text_recognition", "application/pdf", 100 << 20)
assert dl_files.purpose_for("report.pdf", rich_layout=True)[0] == "rich_layout_recognition"
assert dl_files.purpose_for("deck.pptx")[0] == "text_recognition"
assert dl_files.purpose_for("book.xlsx")[0] == "user_data"
assert dl_files.purpose_for("book.epub")[0] == "user_data"
assert dl_files.purpose_for("program.exe") == (None, None, 0)

with tempfile.TemporaryDirectory() as td:
    td_path = Path(td)
    img = td_path / "sample.png"
    img.write_bytes(b"\x89PNG\r\n\x1a\n")
    short_pdf = td_path / "short.pdf"
    short_pdf.write_bytes(b"%PDF-1.4\n1 0 obj << /Type /Page >> endobj\n%%EOF\n")
    long_pdf = td_path / "long.pdf"
    long_pdf.write_bytes(b"%PDF-1.4\n" + b"".join(f"{i} 0 obj << /Type /Page >> endobj\n".encode() for i in range(1, 25)) + b"%%EOF\n")
    big_docx = td_path / "big.docx"
    big_docx.write_bytes(b"PK\x03\x04" + b"0" * (dl_files.LONG_DOC_BYTES + 10))

    assert not dl_files.is_long_document(short_pdf, no_tools=True)
    assert dl_files.is_long_document(long_pdf, no_tools=True)
    assert dl_files.is_long_document(big_docx, no_tools=True)
    assert not dl_files.is_long_document(long_pdf, size=(101 << 20), no_tools=True)

    orig_key = os.environ.pop("DEEPSEEK_API_KEY", None)
    orig_open = urllib.request.urlopen
    try:
        # OCR offline/mock tests
        txt, err = dl_ocr.deepseek_ocr_file(img)
        assert txt is None and "DEEPSEEK_API_KEY" in err, (txt, err)

        os.environ["DEEPSEEK_API_KEY"] = "ds-ocr-secret-test"

        class _Resp:
            def __init__(self, payload):
                self._payload = payload
            def __enter__(self): return self
            def __exit__(self, *a): return False
            def read(self): return json.dumps(self._payload).encode("utf-8")

        def _fake_ocr_ok(req, timeout=None):
            assert req.full_url == dl_ocr.DEEPSEEK_OCR_URL
            assert req.get_header("Authorization") == "Bearer ds-ocr-secret-test"
            return _Resp({"pages": [{"text": "<table><tr><td>123</td></tr></table>"}]})

        urllib.request.urlopen = _fake_ocr_ok
        txt, err = dl_ocr.deepseek_ocr_file(img)
        assert err is None and txt == "<table><tr><td>123</td></tr></table>", (txt, err)

        def _fake_401(req, timeout=None):
            raise urllib.error.HTTPError(req.full_url, 401, "Unauthorized", {}, io.BytesIO(b"nope"))

        urllib.request.urlopen = _fake_401
        txt, err = dl_ocr.deepseek_ocr_file(img)
        assert txt is None and "401" in err and "ds-ocr-secret-test" not in err, (txt, err)

        # Routing decisions
        def _ns(**kw):
            base = dict(doc_engine="auto", allow_network=False, no_tools=False, file_id=None, rich_layout=False, keep_file=False, file_ttl=3600, ask="What is the total?")
            base.update(kw)
            return argparse.Namespace(**base)

        assert dl_files.should_use_deepseek_files(long_pdf, _ns(allow_network=False)) == (False, "offline")
        assert dl_files.should_use_deepseek_files(long_pdf, _ns(allow_network=True, doc_engine="local")) == (False, "local")
        assert dl_files.should_use_deepseek_files(long_pdf, _ns(allow_network=True, no_tools=True)) == (False, "local")
        assert dl_files.should_use_deepseek_files(long_pdf, _ns(allow_network=True)) == (True, "long-document-default")
        assert dl_files.should_use_deepseek_files(short_pdf, _ns(allow_network=True)) == (False, "short-document")
        assert dl_files.should_use_deepseek_files(short_pdf, _ns(allow_network=True, doc_engine="deepseek-files")) == (True, "explicit")
        assert dl_files.should_use_deepseek_files(short_pdf, _ns(allow_network=True, file_id="file-api-existing")) == (True, "file-id")

        os.environ.pop("DEEPSEEK_API_KEY", None)
        assert dl_files.should_use_deepseek_files(long_pdf, _ns(allow_network=True)) == (False, "no-api-key")
        os.environ["DEEPSEEK_API_KEY"] = "ds-files-secret-test"

        # Single-shot run_ask: upload (purpose before file + expires_after) -> chat -> auto-delete
        calls = []

        def _fake_files_flow(req, timeout=None):
            assert req.get_header("Authorization") == "Bearer ds-files-secret-test"
            calls.append((req.get_method(), req.full_url))
            if req.full_url == dl_files.DEEPSEEK_FILES_URL and req.get_method() == "POST":
                raw = req.data
                assert raw.index(b'name="purpose"') < raw.index(b'name="file"'), "purpose must precede file"
                assert b'name="expires_after[anchor]"\r\n\r\ncreated_at\r\n' in raw
                assert b'name="expires_after[seconds]"\r\n\r\n3600\r\n' in raw
                return _Resp({"id": "file-api-001", "object": "file", "bytes": 100, "created_at": 1700000000, "expires_at": 9999999999, "purpose": "text_recognition"})
            if req.full_url == dl_files.DEEPSEEK_CHAT_URL and req.get_method() == "POST":
                body_j = json.loads(req.data.decode("utf-8"))
                assert body_j["model"] == "deepseek-flash"
                assert body_j["messages"][0]["content"][0] == {"type": "file", "file_id": "file-api-001"}
                return _Resp({"choices": [{"message": {"content": "Total is $47,437M (p.5)."}}], "usage": {"prompt_tokens": 1500, "prompt_cache_hit_tokens": 0, "completion_tokens": 12}})
            if req.full_url == f"{dl_files.DEEPSEEK_FILES_URL}/file-api-001" and req.get_method() == "DELETE":
                return _Resp({"id": "file-api-001", "object": "file", "deleted": True})
            raise AssertionError(f"unexpected request: {req.get_method()} {req.full_url}")

        urllib.request.urlopen = _fake_files_flow
        out_dir = td_path / "look-out"
        text, err = dl_files.run_ask(_ns(allow_network=True), long_pdf, out_dir, "sha-abc")
        assert err is None and "Total is $47,437M (p.5)." in text and "file=deleted" in text, (text, err)
        assert "ds-files-secret-test" not in text
        assert calls == [
            ("POST", dl_files.DEEPSEEK_FILES_URL),
            ("POST", dl_files.DEEPSEEK_CHAT_URL),
            ("DELETE", f"{dl_files.DEEPSEEK_FILES_URL}/file-api-001"),
        ], calls

        # Auto-delete must still run if chat fails (no leaked remote file, no leaked key)
        calls.clear()

        def _fake_chat_500(req, timeout=None):
            calls.append((req.get_method(), req.full_url))
            if req.full_url == dl_files.DEEPSEEK_FILES_URL and req.get_method() == "POST":
                return _Resp({"id": "file-api-002", "purpose": "text_recognition"})
            if req.full_url == dl_files.DEEPSEEK_CHAT_URL:
                raise urllib.error.HTTPError(req.full_url, 500, "Server Error", {}, io.BytesIO(b"boom"))
            if req.full_url == f"{dl_files.DEEPSEEK_FILES_URL}/file-api-002" and req.get_method() == "DELETE":
                return _Resp({"id": "file-api-002", "deleted": True})
            raise AssertionError(f"unexpected request: {req.get_method()} {req.full_url}")

        urllib.request.urlopen = _fake_chat_500
        text, err = dl_files.run_ask(_ns(allow_network=True), long_pdf, out_dir, "sha-abc")
        assert text is None and "500" in err and "ds-files-secret-test" not in err, (text, err)
        assert calls == [
            ("POST", dl_files.DEEPSEEK_FILES_URL),
            ("POST", dl_files.DEEPSEEK_CHAT_URL),
            ("DELETE", f"{dl_files.DEEPSEEK_FILES_URL}/file-api-002"),
        ], calls

        # --keep-file caches file_id and second question reuses it without uploading or deleting
        calls.clear()
        urllib.request.urlopen = _fake_files_flow
        text1, err1 = dl_files.run_ask(_ns(allow_network=True, keep_file=True), long_pdf, out_dir, "sha-keep")
        assert err1 is None and "file=kept" in text1, (text1, err1)
        assert calls == [("POST", dl_files.DEEPSEEK_FILES_URL), ("POST", dl_files.DEEPSEEK_CHAT_URL)], calls

        calls.clear()
        text2, err2 = dl_files.run_ask(_ns(allow_network=True), long_pdf, out_dir, "sha-keep")
        assert err2 is None and "file=reused-cache" in text2, (text2, err2)
        assert calls == [("POST", dl_files.DEEPSEEK_CHAT_URL)], calls

        # Explicit --file-id reuses without uploading or deleting
        calls.clear()
        text3, err3 = dl_files.run_ask(_ns(allow_network=True, file_id="file-api-001"), short_pdf, out_dir, "sha-short")
        assert err3 is None and "file=reused" in text3, (text3, err3)
        assert calls == [("POST", dl_files.DEEPSEEK_CHAT_URL)], calls

        # CLI offline guards (exit 2 without --allow-network)
        for flag_args in (
            ["--ocr-engine", "deepseek"],
            ["--doc-engine", "deepseek-files"],
            ["--file-id", "file-api-001"],
            ["--keep-file"],
        ):
            r = subprocess.run([sys.executable, str(SCRIPTS / "look.py"), str(img)] + flag_args, capture_output=True, text=True)
            assert r.returncode == 2 and "--allow-network" in r.stderr, (flag_args, r.returncode, r.stdout, r.stderr)

        # Offline auto mode on a long PDF must stay strictly offline (0 network attempts) even when DEEPSEEK_API_KEY is set
        env = dict(os.environ, DEEPSEEK_API_KEY="ds-files-secret-test")
        r = subprocess.run(
            [sys.executable, str(SCRIPTS / "look.py"), str(long_pdf), "--out", str(td_path / "offline-out"), "--ask", "how many pages", "--no-tools"],
            capture_output=True,
            text=True,
            env=env,
        )
        assert r.returncode == 0, (r.returncode, r.stdout, r.stderr)
        assert "deepseek-files" not in r.stdout, r.stdout
        lj = json.loads((td_path / "offline-out" / "look.json").read_text(encoding="utf-8"))
        assert lj.get("network_attempts", 0) == 0, lj.get("network_attempts")
    finally:
        urllib.request.urlopen = orig_open
        if orig_key is None:
            os.environ.pop("DEEPSEEK_API_KEY", None)
        else:
            os.environ["DEEPSEEK_API_KEY"] = orig_key

# SPSS text follows the encoding record 7/20; ROUND ties go away from zero, as in Excel
import struct  # noqa: E402
import dl_sav  # noqa: E402
import dl_xlcalc  # noqa: E402

sav = b"$FL2".ljust(64) + struct.pack("<4i", 2, 1, 0, 0) + struct.pack("<id", 1, 100.0) + b" " * 84
sav += struct.pack("<6i", 2, 8, 1, 0, 0, 0) + b"CITY    " + struct.pack("<i", 5) + "Größe".encode("cp1252").ljust(8)
sav += struct.pack("<4i", 7, 20, 1, 12) + b"windows-1252" + struct.pack("<2i", 999, 0) + "Köln".encode("cp1252").ljust(8)
s = dl_sav.Sav(sav).parse()
assert s.vars[0]["label"] == "Größe" and list(s.cases()) == [("Köln",)], (s.vars, list(s.cases()))
assert [dl_xlcalc.f_round(x, n) for x, n in ((100000.5, 0), (-100000.5, 0), (2.675, 2), (1234, -2), (5, -10**9))] == [100001, -100001, 2.68, 1200, 0]
for name in (b"windows\x001252", b"hex".ljust(12), b"utf-16".ljust(12)):   # an unusable encoding name keeps UTF-8
    assert dl_sav.Sav(sav.replace(b"windows-1252", name)).parse().enc == "utf-8", name

# --- regressions: pickle streams, pptx order, CSV rejects, recurrences, quoted SQL names ---
import datetime as dt  # noqa: E402
import pickle  # noqa: E402
import zipfile  # noqa: E402
from unittest import mock  # noqa: E402

import dl_cal  # noqa: E402
import dl_drill  # noqa: E402
import dl_drill_ext  # noqa: E402
import dl_extra  # noqa: E402

two = pickle.dumps(1, 2) + pickle.dumps(os.system, 2)
assert dl_extra.classify_globals(dl_extra.scan_pickle(two)[0])[0], "a second pickle must be scanned"


def days(rule, start):
    return [d.strftime("%m-%d") for d in dl_cal.expand(start, dl_cal.parse_rrule(rule), limit=3)[0]]


assert days("FREQ=MONTHLY", dt.datetime(2026, 1, 31)) == ["01-31", "03-31", "05-31"]
assert days("FREQ=MONTHLY;BYMONTHDAY=-1", dt.datetime(2026, 1, 31)) == ["01-31", "02-28", "03-31"]
assert days("FREQ=DAILY;BYDAY=MO,TU,WE,TH,FR", dt.datetime(2026, 1, 2)) == ["01-02", "01-05", "01-06"]

quoted = 'SELECT * FROM "Order Details"'
assert dl_drill.check_sql(quoted, sqlite=True)[1] is None and dl_drill.check_sql(quoted)[1]

with tempfile.TemporaryDirectory() as td:
    td_path = Path(td)
    raw = td_path / "model.pkl"
    raw.write_bytes(pickle.dumps(list(range(100)), 2))
    fake = mock.MagicMock(subtype="pickle", path=raw)
    with mock.patch.object(dl_extra, "PICKLE_RAW_CAP", 10):
        dl_extra.model_pickle(fake)
    assert "PARTIAL" in fake.headline and "no dangerous" not in fake.headline, fake.headline

    ns = 'xmlns:p="urn:p" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
    deck = td_path / "deck.pptx"
    with zipfile.ZipFile(deck, "w") as z:
        z.writestr("ppt/presentation.xml", f'<p:presentation {ns}><p:sldId r:id="b"/><p:sldId r:id="a"/></p:presentation>')
        z.writestr("ppt/_rels/presentation.xml.rels", '<R><Relationship Id="a" Target="slides/slide1.xml"/><Relationship Id="b" Target="slides/slide2.xml"/></R>')
        z.writestr("ppt/slides/slide1.xml", "<a:p><a:t>first file</a:t></a:p>")
        z.writestr("ppt/slides/slide2.xml", "<a:p><a:t>shown first</a:t></a:p>")
        z.writestr("ppt/slides/_rels/slide2.xml.rels", '<R><Relationship Id="n" Type="x/notesSlide" Target="../notesSlides/notesSlide1.xml"/></R>')
        z.writestr("ppt/notesSlides/notesSlide1.xml", "<a:t>its note</a:t>")
    with mock.patch.object(dl_drill_ext.D, "done", lambda text: (text, 0)):
        shown = dl_drill_ext.page_pptx(argparse.Namespace(page="1"), deck)[0]
    assert "shown first" in shown and "its note" in shown, shown

    bad_csv = td_path / "bad.csv"
    bad_csv.write_text("a,b\n" + "1,2\n1,2\n1,2\n1,2,3\n" * 150, encoding="utf-8")
    r = subprocess.run([sys.executable, str(SCRIPTS / "look.py"), str(bad_csv), "--out", str(td_path / "csv-out"), "--no-tools"], capture_output=True, text=True)
    assert r.returncode == 0, (r.returncode, r.stdout, r.stderr)
    facts = json.loads((td_path / "csv-out" / "look.json").read_text(encoding="utf-8"))["facts"]
    assert facts["rejects"] == 150, facts["rejects"]

print("sigmadeeplook dry: ok")
