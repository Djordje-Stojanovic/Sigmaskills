# Cards, rates and boot notes (Colab & Vast.ai)

Single source of truth for rented-compute cards. Colab changes rates and capacity without notice; verify live with `colab --auth adc usage`. Measured on a Google AI Ultra account (2026-12-13 TPU runs; 2026-11-23/24 GPU & CPU baselines).

## Quick pick

- **BF16 / JAX / PyTorch-TPU (≤31 GiB):** **TPU v6e-1** (best TFLOP/s per CU), or **TPU v5e-1** for instant `5.2 s` boot when ≤15.75 GiB fits.
- **CUDA / NVENC / >32 GiB VRAM:** **L4** (everyday CUDA/TTS) or **G4** (`95 GiB` VRAM); try A100 once and fall back to TPU/G4/L4 on HTTP `503`.
- **CPU renders or exact local GPU match:** **CPU High-RAM** for CPU/browser/FFmpeg renders; **Vast.ai** when matching a specific local chip (e.g. ARM64 GB10) or a card Colab refuses.

## What Colab gave, 18 to 28 Dec 2026

One Ultra account, 1,447 requests in the CLI's log. Counted without the 412 answers (no slot free), which say nothing about the card:

| Card | Started / asked |
|---|---:|
| CPU, CPU High-RAM | 114 / 114 |
| T4 | 26 / 26 |
| T4 High-RAM | 30 / 36 |
| L4 | 24 / 208 |
| A100 High-RAM | 1 / 174 |
| G4, A100 40 GB, H100 | 0 / 508 |

- If the job fits 15 GiB, ask for a T4 before an L4. Split off the CPU part of a job and start it at once.
- While any GPU or TPU ran on the account, all 223 requests for another one got 412. Between 24 Nov and 17 Dec several ran side by side, so the limit moves: `sessions` and the answer decide, not this line.

## Google Colab cards

| Card | CU/h | Memory / CPUs | Measured throughput | TFLOP/s per CU/h | Boot & notes |
|---|---:|---|---:|---:|---|
| **TPU v6e-1** | 7.10 | 31.24 GiB HBM, 172.95 GiB host, 44 CPUs | 794.84 BF16 (`4096²`) · 725.88 (`8192²`) · 719.27 (`16384²`) | **111.95** | ~156 s alloc / ~158 s kernel (`2.03×` v5e-1, `2.78×` G4, `3.98×` L4, `91.02×` High-RAM CPU per CU); batch-16 Transformer: `2.98M` fwd / `818k` train tok/s; JAX `0.11.2` + native PyTorch on `tpu:0` via `torch_tpu 0.2.0` (no `torch_xla`) |
| **TPU v5e-1** | 3.43 | 15.75 GiB HBM, 47.05 GiB host, 24 CPUs | 189.6 BF16 | **55.28** | `5.2 s` boot; batch-16 Transformer: `1.23M` fwd / `409k` train tok/s; JAX + `torch_tpu 0.2.0` |
| **G4** (RTX PRO 6000 Blackwell) | 10.05 | 95 GiB GPU | 404.5 FP16 | **40.25** | ~6 s boot; heavy CUDA / >32 GiB VRAM |
| **A100 40 GB** / **High-RAM 80 GB** | 6.73 / 8.88 | 40 / 80 GiB GPU | — | — | Often HTTP `503`; try once, then fall back to TPU/G4/L4 |
| **L4** | 1.94 | 24 GiB GPU | 54.6 FP16 | **28.14** | ~6 s boot; everyday CUDA / TTS |
| **T4** / **T4 High-RAM** | 1.15 / 1.57 | 15 GiB GPU | 22.3 FP16 | **19.39** | ~6–8 s boot; light FP16 only, avoid heavy renders |
| **CPU High-RAM** | 0.26 | 8 cores, 50 GiB | 0.319 FP32 | **1.23** | ~8 s boot; best for CPU/browser/FFmpeg renders |
| **CPU** | 0.08 | 2 cores, 12 GiB | 0.048 FP32 | **0.60** | ~20 s boot; tiny scripts only |

## Boot flags & `[?]` orphan cleanup

- **TPU v6e-1 boot fix:** `COLAB_CLI_REQUEST_TIMEOUT=600 COLAB_CLI_ASSIGN_RETRIES=0` (~156 s allocation, ~158 s kernel ready).
- **Orphan check after any timeout:** the CLI saves a session name only after allocation returns. Run `colab --auth adc sessions`; if a `[?]` endpoint appears that was not in the list before your request and is the card you asked for, release it via `colab_cli`'s `client.unassign(endpoint)` before retrying so it does not keep burning units.

## Vast.ai

Use when Colab refuses a card or a run needs a specific chip (e.g. ARM64 GB10 at ~$0.28–0.42/h). Read live prices with `vastai search offers ... -o dph_total`.
