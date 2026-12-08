# Harnesses: how to start, message and stop agents

<!-- One source: registry/harnesses.md. `npm run harnesses:sync` copies it into every skill that starts agents; a test fails on any drift. Edit the source, never a copy. -->

Checked 2026-11-30 against T3 Code 0.1.13, Antigravity CLI 1.5.16–1.5.20 and App 2.36.0, Gemini CLI 0.71.0, Claude Code 2.1.332 and Codex 0.163.0. Hosts change fast: when a fact matters, check the host's own docs (the context7 MCP, a web search). A host not listed here: read its docs before you start an agent on it.

## Find the harness

The harness the user names wins. Else read your own tool names: `Agent` is Claude Code, `spawn_agent` is Codex, `invoke_subagent` is Antigravity, `delegate_task` or `orchestrator_capabilities` (or a `mcp_t3-code_*` prefix) is T3 Code. Else the environment: `T3_ACP_MCP_CALL` or `T3_ACP_MCP_NODE` set means a T3 Code thread. Else ask once.

## Start, message and stop a sub-agent

| Harness | Start a worker | Message a warm one | Stop it | Headless, closed input |
|---|---|---|---|---|
| Claude Code | `Agent` (`isolation: "worktree"`, background); its notice wakes you | `SendMessage` to its id or name | `TaskStop` | `claude -p "…" < /dev/null` |
| Codex | `spawn_agent`, then `wait_agent` | `send_input` | `close_agent` | `codex exec "…" < /dev/null` |
| Antigravity `agy` | `invoke_subagent` (`TypeName: "self"`, `"research"` or `"browser"`; `Workspace: "branch"` for a worktree, `"inherit"` or `"share"`) | `send_message` | `manage_subagents` | `agy -p "…" < /dev/null` (no `--agent`) |
| T3 Code, any provider | `delegate_task` (`isolation:'worktree'`, `mode:'async'`); completion wakes the parent | `t3_thread_send` to the child's thread | `task_cancel` with the task id | start the run inside a T3 thread |
| Cursor | its `task` sub-agent | message the parent | Stop | `agent -p "…" < /dev/null` |
| OpenCode | its own sub-agents | message the parent | Stop | `opencode run "…" < /dev/null` |
| pi | none built in (lapi: plan boxes) | RPC `follow_up` | `Esc` | `pi -p "…" < /dev/null` |
| Gemini CLI | none | none | none | `gemini -p "…" < /dev/null` |

- A sub-agent sees none of your chat: its brief names the files to read, the done line and the rules.
- A review is always a fresh sub-agent, never a message to the one that built the change.
- No way to start an agent: do the jobs one at a time yourself, and say so.
- Closed input matters: on an open, empty stdin `claude -p` waits 3 s and `codex exec` waits until input ends.

## T3 Code

T3 Code drives other harnesses (Claude Code, Codex, Cursor, Antigravity, OpenCode, pi, and more). It has no loop of its own: a `/goal` goes to the provider.

1. Call `orchestrator_capabilities` once per thread, before the first `delegate_task`. It lists the providers, models and options. Never guess a model id.
2. Every worker that runs commands is a `delegate_task` child, on every provider: `isolation:'worktree'`, `mode:'async'`, a `target` (`providerInstanceId`, `model`, `options`; `environmentId` for another machine) and a `task` that stands alone. The provider's own sub-agents show in T3 as read-only: the user cannot message or stop them.
3. A child never runs wider than its parent: start the parent at **Full access** and leave `runtimeMode` out.
4. Children cannot watch pull requests. The parent calls `watch_pull_request`, and `unwatch_pull_request` before it hands back.
5. T3 tools can load late: try a tool's name once before you call it absent.
6. **`delegate_task` missing from your tools.** In an Antigravity (ACP) thread, T3 can declare `orchestrator_capabilities`, `task_status`, `task_cancel` and `t3_thread_*` as tools but leave `delegate_task` out. When `T3_ACP_MCP_NODE` or `T3_ACP_MCP_CALL` is set, call it through the ACP bridge in the terminal:
   - POSIX: `ELECTRON_RUN_AS_NODE=1 "$T3_ACP_MCP_NODE" ${T3_ACP_MCP_ENTRYPOINT:+"$T3_ACP_MCP_ENTRYPOINT"} acp-mcp-call delegate_task '<json>'`
   - Windows PowerShell: pipe the JSON to stdin, `'<json>' | & $env:T3_ACP_MCP_CALL delegate_task -`. Or run `$env:T3_ACP_MCP_NODE` directly, so `cmd.exe` never mangles `&`, `<` or `>` in the JSON.
   - The same bridge reaches every other T3 tool: `'{}' | & $env:T3_ACP_MCP_CALL orchestrator_capabilities -`.
   - Never replace `delegate_task` with `t3_thread_launch` or `t3_thread_send` while the bridge is there: those make top-level threads, not children.
7. `/goal`: a Claude, Codex, OpenCode (2.2.5+) or Antigravity (T3 0.1.13+) thread runs the provider's native `/goal`. In an Antigravity thread, Stop interrupts the turn; then tell it to stop pursuing the goal. `pause`, `resume` and `clear` do not exist there. Codex and OpenCode pause on Stop (`/goal resume`).

## Antigravity and Gemini: the 1x/4x quota rule

`agy` 1.5.17+ bills by how the agent starts.

| Bills **1x quota** | Bills **4x quota** |
|---|---|
| a default session, `agy acp` (how T3 Code runs Antigravity) | `agy --agent <name>` |
| a T3 `delegate_task` child | custom agents in `.agents/agents/*` |
| plain `agy -p "…"` without `--agent` | plugin agents |
| built-in `invoke_subagent` with `TypeName: "self"` or `"research"` | |

- Never pass `--agent` to a worker or a reviewer, and never start a custom or plugin agent for routine work. The user names one, or it does not run.
- `/swarm`, `/run-workflow`, `/teamwork` and `/boost` burn quota fast: only when the user names them.
- `/teamwork <goal>` (docs, 2026-12): an interview (what, not how; a check per requirement; which shortcuts are off-limits, which sets the integrity mode), one approved prompt, then a Sentinel, an orchestrator, workers that never edit one file at once, a Critic, a Challenger, an Auditor that checks claims against real command output, and a Success Auditor that re-runs everything before the result. Its codebase-optimisation mode (blog, 2026-12-03) adds worker-built fast proxies checked by rank agreement (Kendall tau >= 0.5) against clean-room true runs. `sigmaclimb` holds the same loop on any host.
- In a T3 thread, command-running workers are `delegate_task` children (1x, each with its own composer). Native `invoke_subagent` stays for short read-only lookups.
- Skills: CLI 1.5.16+ and App 2.36.0+ read `~/.agents/skills`; `~/.gemini/config/skills` wins over it. On Windows the Antigravity copy must be a real folder, not a junction: `agy` lists no skill behind a junction.
- Gemini CLI 0.71.0 has no sub-agents and no `/goal`: one job at a time, or `gemini -p` headless.

## Call a skill

`/<skill>` in Claude Code, Antigravity, Cursor and OpenCode; `$<skill>` in Codex; `/skill:<skill>` in pi; in T3 Code, the call of the provider it drives. On Windows, Git Bash turns a leading `/word` argument into a path: use PowerShell or `MSYS_NO_PATHCONV=1`.
