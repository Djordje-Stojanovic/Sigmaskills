# Harnesses: how to start, message and stop agents

<!-- One source: registry/harnesses.md (metadata in registry/harnesses.json). `npm run harnesses:sync` copies it into every skill that starts agents; `npm run harnesses:check` and `npm test` fail on drift. Edit the source, never a copy. -->

Checked 2026-12-22 against all 8 first-class harnesses: Claude Code 2.1.354, Codex 0.179.0, DeepSeek Harness (`dsh`) 0.3.0-rc.4, Antigravity CLI 1.6.1 / App 2.42.0, T3 Code 0.1.17, Cursor / Grok Build (`agent` 2026.12.14 / `grok` 2.0.13 / `@cursor/sdk` 1.6.1), OpenCode 2.6.6, and Pi 1.11.0 (plus legacy Gemini CLI 0.73.0). Hosts change fast: run `npm run harnesses:check` in Sigmaskills or check the host's own docs (context7 MCP or web search) when a fact matters. A host not listed here: read its docs before you start an agent on it.

## Find the harness

The harness the user names wins. Else read your own tool names: `Agent` is Claude Code, `spawn_agent` is Codex, `subagent` / `subagent_fork` with `interrupt_agent` is DeepSeek Harness (`dsh`), `invoke_subagent` is Antigravity, `subagent` returning `sessionID` with `cancel` / `automation.create` is OpenCode 2, `Task` or `send_subagent_message` is Cursor / Grok Build, and `delegate_task` or `orchestrator_capabilities` (or a `mcp_t3-code_*` prefix) is T3 Code. Else check the environment (`T3_ACP_MCP_CALL` or `T3_ACP_MCP_NODE` set means a T3 Code thread; `DSH_HOME` indicates DeepSeek Harness; `PI_CODING_AGENT_DIR` indicates Pi). Else ask once.

## Start, message and stop a sub-agent

| Harness | Start a worker | Message a warm one | Stop it | Headless, closed input |
|---|---|---|---|---|
| Claude Code | `Agent` (`isolation: "worktree"`, background by default interactively); completion notice wakes you | `SendMessage` to its agent id or name (also resumes finished ones) | `TaskStop` (by id or name) | `claude -p "…" --permission-mode auto < /dev/null` (`-p` starts in Manual mode on v2.1.302+) |
| Codex | `spawn_agent`, then `wait_agent` (V1 default, max 6 threads, depth 1; V2 opt-in adds `list_agents`) | `send_input` (`interrupt: bool`; V2: `send_message` / `followup_task`) | `close_agent` (V2: `stop_agent` / `interrupt_agent`) | `codex exec "…" < /dev/null` (PowerShell: `$null \| codex exec "…"`) |
| DeepSeek Harness `dsh` | `subagent` (fresh) or `subagent_fork` (inherits parent); completion wakes live parent; `wait_agent` awaits inbox | `send_message` to its tree path (e.g. `reviewer/checker` or `lead`) | `interrupt_agent` (local child stays resumable) | `dsh --profile headless "…" < /dev/null` |
| Antigravity `agy` | `invoke_subagent` (`TypeName: "self"`, `"research"`, `"image-generator"` or `"browser"`; `Workspace: "branch"` for a worktree, `"inherit"` or `"share"`; `Model: "inherit"`, `"flash_lite"`, `"flash"` or `"pro"`) | `send_message` | `manage_subagents` | `agy -p "…" < /dev/null` (no `--agent`) |
| T3 Code, any provider | `delegate_task` (`isolation:'worktree'`, `mode:'async'`, `target.options` object `{"key":"value"}`); completion wakes the parent | `t3_thread_send` to the child's thread | `task_cancel` with the task id | start the run inside a T3 thread (host scripts: `t3 thread start . "…" --wait`) |
| Cursor / Grok Build | `Task` sub-agent (`agent` / Agents Window: `explore`, `browser`, `.cursor/agents/*.md`, optional worktrees); unified `grok` v2.0+: `general-purpose`/`explore`/`plan` (`.grok/agents/`) + JS `.grok/workflows/*.js` | `agent`: resume by agent id; unified `grok` v2.0+: `send_subagent_message` (steer/queue) | Stop (`x` in `grok` dock / `/workflow stop <run>`) | `agent -p "…" --force --trust < /dev/null` (unified: `grok -p "…" --always-approve < /dev/null`) |
| OpenCode | `subagent` tool (`agent`, `description`, `prompt`, optional `model: provider/model#variant`); always background since v2.3.0, wakes parent when idle | `subagent` tool with returned `sessionID` | `cancel` tool (or `tools.opencode.session.interrupt` in `full_codemode`), else Stop / `Esc` | `opencode run "…" < /dev/null` (`-w` worktree, `--auto`, `-m provider/model#variant`) |
| pi | none built in (extensions such as `pi-subagents`; lapi: plan boxes + subagent extension) | RPC `follow_up` or `steer` | `Esc` (RPC: `clear_queue` then `abort`) | `pi -p "…" < /dev/null` |
| Gemini CLI | none | none | none | `gemini -p "…" < /dev/null` |

- A sub-agent sees none of your chat: its brief names the files to read, the done line and the rules.
- A review is always a fresh sub-agent, never a message to the one that built the change.
- No way to start an agent: do the jobs one at a time yourself, and say so.
- Closed input matters: on an open, empty stdin `claude -p` waits 3 s, `opencode run` waits 1 s, and `codex exec` waits until EOF. On `dsh --profile headless`, passing a positional task ignores stdin, while omitting it reads stdin and exits 1 on empty input.

## T3 Code

T3 Code drives other harnesses (Claude Code, Codex, Grok Build [formerly Cursor SDK, `providerInstanceId: "cursor"`], Antigravity, OpenCode, DeepSeek Harness / ACP Registry, Pi, Muse Code, Kiro, fx). It has no loop of its own: a `/goal` goes to the provider.

1. Call `orchestrator_capabilities` once per thread, before the first `delegate_task` (supports `environmentId`, `refresh`, `search`). It lists the providers, models, options and runtime modes. Never guess a model id.
2. Every worker that runs commands is a `delegate_task` child, on every provider: `isolation:'worktree'` (or `'shared'`), `mode:'async'` (or `'wait'`, max `timeoutMs` 45 s), a `target` (`providerInstanceId`, `model`, `options` as an object map `{"key": "value"}` since T3 0.1.14 — `{}` or `[]` clears inherited options; `environmentId` for a linked machine, always on since T3 0.1.16) and a `task` that stands alone. The provider's own sub-agents show in T3 as read-only: the user cannot message or stop them.
3. A child never runs wider than its parent: start the parent at **Full access** and leave `runtimeMode` out (`inherit`, `approval-required`, `auto-accept-edits`, `auto`, `full-access`; narrowing pauses for human approval and is not read-only).
4. Children cannot watch pull requests (`watch_pull_request` and `unwatch_pull_request` are hidden from subagents). The parent calls `watch_pull_request`, and `unwatch_pull_request` before it hands back.
5. T3 tools can load late or via deferred proxy (`tool_search` + `tool_call`): try a tool's name (or `tool_search`) once before you call it absent.
6. **`delegate_task` missing from your tools.** In an Antigravity (ACP) thread (especially pre-0.1.14 or before `agy 1.5.26+` eager loading), T3 can declare `orchestrator_capabilities`, `task_status`, `task_cancel` and `t3_thread_*` as tools but leave `delegate_task` out. When `T3_ACP_MCP_NODE` or `T3_ACP_MCP_CALL` is set, call it through the ACP bridge in the terminal:
   - POSIX: `ELECTRON_RUN_AS_NODE=1 "$T3_ACP_MCP_NODE" ${T3_ACP_MCP_ENTRYPOINT:+"$T3_ACP_MCP_ENTRYPOINT"} acp-mcp-call delegate_task '<json>'`
   - Windows PowerShell: pipe the JSON to stdin, `'<json>' | & $env:T3_ACP_MCP_CALL delegate_task -` (encode non-ASCII as `\uXXXX` because Windows PowerShell pipes ASCII). Or run `$env:T3_ACP_MCP_NODE` directly, so `cmd.exe` never mangles `&`, `<` or `>` in the JSON.
   - The same bridge reaches every other T3 tool: `'{}' | & $env:T3_ACP_MCP_CALL orchestrator_capabilities -`.
   - Never replace `delegate_task` with `t3_thread_launch` or `t3_thread_send` while the bridge is there: those make top-level threads, not children.
7. `/goal`: Claude, Codex, OpenCode (2.2.5+) and Antigravity (T3 0.1.10+, `agy` 1.5.1+, 1.5.22+ recommended) run the provider's native `/goal`. DeepSeek Harness (`dsh`/ACP), Pi, Grok Build (`cursor`) and Muse Code have no T3-integrated `/goal` (use `schedule_task` or Workflows). In an Antigravity thread, Stop interrupts the turn; then tell it to stop pursuing the goal. `pause`, `resume` and `clear` do not exist there. Codex and OpenCode pause on Stop (`/goal resume`); Claude keeps the goal active after Stop (`/goal clear` removes it).

## Antigravity and Gemini: the 1x/4x quota rule

`agy` 1.5.17+ bills by how the agent starts.

| Bills **1x quota** | Bills **4x quota** |
|---|---|
| a default session, `agy acp` (how T3 Code runs Antigravity) | `agy --agent <name>` |
| a T3 `delegate_task` child | custom agents in `.agents/agents/*` (or `~/.gemini/config/agents/*`) |
| plain `agy -p "…"` without `--agent` | plugin agents |
| built-in `invoke_subagent` with `TypeName: "self"`, `"research"`, `"image-generator"` or `"browser"` | |

- Never pass `--agent` to a worker or a reviewer, and never start a custom or plugin agent for routine work. The user names one, or it does not run.
- `/swarm`, `/run-workflow`, `/teamwork` and `/boost` multiply agent runs and burn quota fast: only when the user names them. (`/swarm` and `/run-workflow` are on all plans; `/boost` and `/teamwork` require paid plans.)
- `/teamwork <goal>` (docs, 2026-12): a scoping interview (what, not how; an objective check per requirement; which shortcuts are off-limits, setting integrity mode), one approved prompt, then a `Sentinel`, an orchestrator, `Workers` with exclusive file ownership, and independent `Critic`, `Challenger`, `Auditor` and `Success Auditor` gates. Its codebase-optimization mode (blog, 2026-12-03) adds worker-built fast proxies checked by rank agreement (Kendall tau >= 0.5) against clean-room true runs. `sigmaclimb` holds the same loop on any host.
- In a T3 thread, command-running workers are `delegate_task` children (1x, each with its own composer). Native `invoke_subagent` stays for short read-only lookups.
- Skills: CLI 1.5.16+ and App 2.36.0+ read `~/.agents/skills`; `~/.gemini/config/skills` wins over it (CLI also reads `~/.gemini/antigravity-cli/skills` and `~/.gemini/skills`, which the App ignores; workspace `.agents/skills` walks up to `.git` or `.jj`). Built-in skills do not count against the 20,000-token user customization budget (CLI 1.5.30+). On Windows the Antigravity copy in `~/.gemini/config/skills` must be a real folder, not a junction: `agy` lists no skill behind a junction.
- Gemini CLI 0.73.0 (legacy) has no sub-agents and no `/goal`: one job at a time, or `gemini -p "…" < /dev/null` headless.

## Harness quick notes

- **Claude Code (`2.1.354`):** Native project `AGENTS.md` loads on v2.1.277+ (v2.1.281+ everywhere; `/cd` & subfolder hook fixes in 2.1.346) whenever no `CLAUDE.md`/`.claude/CLAUDE.md`/`CLAUDE.local.md` sits in cwd or above (user `~/.claude/CLAUDE.md` still loads alongside it). Skills load only from `.claude/skills` and `~/.claude/skills` (not `.agents/skills`). Interactive sessions start in `auto` mode; `claude -p` starts in Manual mode (v2.1.302+), so pass `--permission-mode auto` or `--allowedTools`. In `acceptEdits`, `mv` prompts since v2.1.340.
- **Codex (`0.179.0`):** Multi-agent is on by default via `agents.enabled` (`features.multi_agent` deprecated). `spawn_agent` has no per-subagent `worktree` option (use session-level `codex --worktree` or `codex exec --worktree`). Reads `.agents/skills` and `~/.agents/skills`. `--full-auto` and `approval_policy = "untrusted"` are removed (use `--sandbox workspace-write` or `--approve-for-me`); `-c`/`--config` is deprecated for non-legacy keys (use `config.toml`); `codex exec` skips project `.codex/` config/hooks/MCP until `--trust` is passed.
- **DeepSeek Harness (`dsh` `0.3.0-rc.4`):** Native multi-level named subagent tree (`subagent`, `subagent_fork`, `list_agents`, `send_message`, `interrupt_agent`, `wait_agent`) works in `web`, `desktop`, `acp` and `headless` profiles. Reads `.dsh/skills`, `.agents/skills`, `~/.dsh/skills` (`$DSH_HOME/skills`) and `~/.agents/skills` (`$DSH_AGENTS_HOME/skills`). On T3 Code, runs via local ACP (`driverKind: "acpRegistry"`, `dsh --profile acp`); on Windows, T3 launches ACP without a shell so point at the Node/Electron executable and CLI script rather than `dsh.cmd`.
- **Cursor / Grok Build (`agent` `2026.12.14`, `grok` `2.0.13`, `@cursor/sdk` `1.6.1`):** Two CLIs exist (`agent`/`cursor-agent` and unified `grok` v2.0+ via `cursor-agent update --channel grok`). `~/.agents/skills` is the one global skill folder both read (plus `.agents/skills`, `.cursor/skills`, `.grok/skills`). In T3 Code (`providerInstanceId: "cursor"`, display name **Grok Build**), native `Task` subagents are read-only; on Windows the SDK has no filesystem sandbox (use **Full access** for unattended runs).
- **OpenCode (`2.6.6`):** V2 (`@opencode/cli`) is a separate package from legacy V1 (`opencode-ai` 1.19.x; never run both side by side against one DB). `subagent` always runs in the background (v2.3.0+) with no per-call `worktree` option (use `opencode run -w`, `worktree_create` + `opencode.session.move`, or T3 `delegate_task`). Reads `.opencode/skills`, `.agents/skills`, `.claude/skills`, `~/.config/opencode/skills`, `~/.agents/skills`, `~/.claude/skills`.
- **Pi (`1.11.0`):** Repo moved to `earendil-works/pi`. No built-in sub-agent tool (use extensions; `v1.8.0` added `pi.appendUsage()`). Reads `.agents/skills`, `~/.agents/skills`, `.pi/skills`, `~/.pi/agent/skills` (project skills require `/trust` or `--approve`; `--agent-dir` overrides `~/.pi/agent`).

## Call a skill

`/<skill>` in Claude Code, DeepSeek Harness (`dsh`), Antigravity, Cursor / Grok Build, and T3 Code (also `$<skill>` in T3 composer); `$<skill>` in Codex; `/skill:<skill>` in Pi; `@<skill>` (or `skill` tool) in native OpenCode 2 (`$<skill>` or `/<skill>` in T3 Code). On Windows, Git Bash turns a leading `/word` argument into a path: use PowerShell or `MSYS_NO_PATHCONV=1`.
