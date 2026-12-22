## 1. Environment and mode

### 1.1 Seven capabilities

| Bit | Question | Effect |
|---|---|---|
| `fs` | Can I write files that outlive this session? | No: mode C; the state block rides in the reply |
| `shell` | Can I run a command? | Builds, checks, git, headless reviewers |
| `spawn` | Can I start a sub-agent with a clean context? | Team mode and fresh reviewers |
| `ask` | Is there a person to answer (a question tool or live chat)? | Without it: the headless rule |
| `wake` | Can I make myself run again (run-to-done, continue hook, timer)? | Without it, the user or a driver starts each round |
| `web` | Can I fetch or search pages? | Research rounds and fact checks |
| `headless` | Is nobody watching? | Never ask, never wait |

### 1.2 Probe order (cheapest first)

1. The harness the user named wins for identity; still probe the bits.
2. Read your own tool list (table 1.3). It runs nothing.
3. With `shell`, one read-only command to inspect host environment markers (see [harnesses.md](harnesses.md) for the full 8-harness list, including T3 Code env vars). Print names only. Bash: `compgen -e | grep -E '^(CLAUDECODE|CLAUDE_CODE_CHILD_SESSION|CODEX_.*|T3_.*|DSH_HOME|PI_CODING_AGENT_DIR|GEMINI_CLI|CI)$' ; [ -t 0 ] && echo tty || echo no-tty`. PowerShell: `Get-ChildItem env: -Name | Where-Object { $_ -match '^(CLAUDECODE|CLAUDE_CODE_CHILD_SESSION|CODEX_.*|T3_.*|DSH_HOME|PI_CODING_AGENT_DIR|GEMINI_CLI|CI)$' }`.
4. Write test: write a new `.createtext_probe_<random>` (nothing existing is touched), read it back, delete it. Failure means read-only (the default `codex exec` sandbox, or a non-git folder under Codex).
5. Web test only if research is in scope: one fetch of a known page (`codex exec` has network off by default).
6. Ask only when two modes stay open, as grill question G41.

Write one line to `LOOP.md`: `Env: harness=â€¦ fs=â€¦ shell=â€¦ spawn=â€¦ ask=â€¦ wake=â€¦ web=â€¦ headless=â€¦ (probed <date>)`. Probe again only when the harness changes.

### 1.3 Identify the harness

Match your tool list and environment against [harnesses.md](harnesses.md) and the "Identify by" column in 12.2 (covering all 8 first-class harnesses â€” Claude Code, Codex, DeepSeek Harness `dsh`, Antigravity, T3 Code, Cursor / Grok Build, OpenCode 2, Pi â€” plus legacy Gemini CLI). Plain chat has no file, shell or agent tool; a sandbox with throwaway files counts as no `fs`. A bare API call has no tools and no reply channel unless the caller sends the state back (12.2). T3 Code is an orchestration layer over another provider: probe the provider under it and use `delegate_task` and its scheduler ([harnesses.md](harnesses.md#t3-code)). **Unsure whether headless? Treat it as headless.** Asking in a headless run parks it; not asking in a live run costs one logged default.

### 1.4 From bits to mode

```text
fs = none or ro, a person replies          -> C  chat round-trip (state block, 14.9)
nobody replies                             -> U  unattended (headless rule; one round per start)
fs = rw                                    -> S  single agent
S + 3+ independent units + spawn + G38 yes -> T  team
owner alternates live and unattended       -> H  hybrid: S or T plus a wake or a driver
```

A one-shot API call with no reply channel follows U and returns the state block. No page count picks the mode. With no shell, pick the build fallback separately (9.2). G41 is asked only when two modes stay open; otherwise the confirmation's Process line states the mode.

---
