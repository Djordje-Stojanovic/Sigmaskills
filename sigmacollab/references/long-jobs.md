# Long jobs on Colab: big uploads, streamed output, Windows programs

Seen in one run, 23 to 24 Nov 2026, on CPU High-RAM (0.26 units per hour; 1 h 45 min cost 0.40 units). A dated record, not a promise: check `colab <command> --help` before you rely on it.

## Files in

- Download large footage, weights, or datasets directly on the runtime (`curl -L`, `wget`, `yt-dlp`, `hf download`) at datacenter speed instead of uploading 500 MB+ from a local machine. Upload only local-only inputs (scripts, configs, short clips, private bundles).
- The target path of `colab upload` starts with `content/` (`colab upload -s NAME local.zip content/local.zip`); without it the file lands somewhere else.
- `colab upload` can exit 0 and still print `Upload failed:`. Check the text, not only the exit code.
- A 1.6 GB archive failed as one plain upload. Split into 16 MiB parts, it went up in parallel, each part retried on failure, then joined on the runtime.
- A private repo goes up as a `git bundle`: no token reaches the runtime, so it cannot clone.

## GPU fast path (prove CUDA, NVENC, and WebGL at runtime)

- **CUDA libs for `faster-whisper` / `ctranslate2`:** pip wheels put `libcublas.so.12` and `libcudnn` under `site-packages/nvidia/*/lib`, outside the default loader path. Missing `libcublas.so.12` causes `device="cuda"` to fail (which leads scripts or agents to fall back to slow CPU `int8`). Export `LD_LIBRARY_PATH` first, pass explicit `device="cuda"`, and run a 1-second silent smoke test before starting a batch:

```bash
export LD_LIBRARY_PATH="$(python3 -c 'import glob, os, site; print(":".join(d for p in site.getsitepackages() for d in glob.glob(os.path.join(p, "nvidia", "*", "lib"))))'):/usr/local/cuda/lib64:${LD_LIBRARY_PATH:-}"
python3 -c 'import numpy as np; from faster_whisper import WhisperModel; m = WhisperModel("tiny", device="cuda", compute_type="float16"); list(m.transcribe(np.zeros(16000, dtype=np.float32))[0]); print("CUDA Whisper OK")'
```

- **FFmpeg NVENC:** run a 1-frame runtime encode probe rather than `ffmpeg -encoders` (which only checks compile-time support and passes even when NVENC fails to initialize), then encode with `-c:v h264_nvenc` instead of CPU `libx264`:

```bash
ffmpeg -loglevel error -f lavfi -i color=c=black:s=256x256:d=0.1 -frames:v 1 -c:v h264_nvenc -f null -
```

- **Headless Chromium / WebGL:** `nvidia-smi` only proves the driver sees the GPU and Chrome flags (`--use-gl=angle --use-angle=vulkan` or `--use-gl=egl`) only request a backend. Print `UNMASKED_RENDERER_WEBGL` in headless mode to confirm NVIDIA/EGL rather than software `SwiftShader`:

```bash
google-chrome --headless=new --no-sandbox --use-gl=egl --dump-dom 'data:text/html,<body><pre id=r></pre><script>const g=document.createElement("canvas").getContext("webgl"),e=g&&g.getExtension("WEBGL_debug_renderer_info");document.getElementById("r").textContent="WEBGL_"+"RENDERER="+(e&&g.getParameter(e.UNMASKED_RENDERER_WEBGL)||"NO_WEBGL");</script></body>' | grep -o 'WEBGL_RENDERER=[^<]*'
```

If a job must run on CPU, use CPU High-RAM instead of a GPU runtime.

## Output back

`colab exec` returns only what the cell prints, and only while its connection holds. A long child process runs detached (SKILL.md section 5): send its stdout and stderr to a log file on the runtime and read the tail with short `exec` calls. Stream a child through the cell's stdout only when the whole call is short:

```python
p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)
for line in p.stdout:
    sys.stdout.write(line); sys.stdout.flush()
```

## A Windows program under Wine

A Windows game from 2001 reached its menu in 10.2 s under Wine 9.0 on Ubuntu 24.04 with:

- `vc_redist.x86` (for `mfc140.dll`);
- `libgl1:i386` and `libgl1-mesa-dri:i386` (DirectDraw), and the DirectDraw renderer set to `gdi` (`HKCU\Software\Wine\Direct3D`, `DirectDrawRenderer`);
- a PulseAudio null sink as the default sink (DirectSound), with Wine's audio driver set to `pulse`;
- `Xvfb :N -screen 0 1024x768x16`, and the program started in `wine explorer /desktop=NAME,1024x768`.

## A Windows test suite on Linux

Take a baseline on the runtime before the first change. One suite gave 589 passed on Windows and 311 passed, 275 skipped, 3 failed on the runtime: 275 tests needed Windows binaries, 1 compared paths with backslashes, 2 depended on the order the tests ran in. Name each such test once as `windows-only` with its reason, then compare every later run against that baseline.
