---
name: sigmacreate
description: 'Use when asked for sigmacreate or to make, write or install a new skill: a public skill to publish, with no personal data, or a local skill for one project, repo or machine. Ends with the skill installed and picked up. Do not use for a correction given twice (SigmaCorrect).'
---

# SigmaCreate

Make one skill and leave it working: written, installed, and picked up by a fresh agent. A skill's description loads on every turn; its body loads only when the skill fires. Keep the core short and static-first, pull detail on demand, and keep only lines that change what the agent does.

Two routes:

- **Public:** a skill strangers install, like the Sigma skills. No personal names, hosts, paths, accounts, or keys; lands in the skill repo it publishes from.
- **Local:** a skill for one project, repo, or machine; may name local paths, commands, and terms; lands where that place's agents load skills.

## 1. Pick the route and find out

Take the route from the request (publishing / "for everyone" / a skill repo → public; this repo / machine / local path → local); ask only if neither is clear.

Inspect before asking: the current chat (a completed workflow with user corrections is the best draft), the target repo's `AGENTS.md` / `CLAUDE.md` and two existing skills (house conventions and registries), and installed skills (improve an existing one instead of duplicating it). Ask at most one message (BLUF + SCQA + 1-3-1 from SigmaWrite's `references/questioning.md`) for what none of those answered — usually trigger words and what done looks like.

**Done when** you have the route, name, three prompts that must trigger the skill, and one near prompt that must not.

## 2. Write it

One folder named after the skill (lowercase, hyphens, `<= 64` chars) holding `SKILL.md`:

```markdown
---
name: <folder name>
description: 'Use when <words people say>. <What it does, briefly>. Do not use for <nearest neighbour> (<its name>).'
---

# <Title>

<One paragraph: the outcome and how to verify it.>

## 1. <First step>
<What to achieve.> **Done when** <an observable check>.
```

Design principles:

- **Description:** quoted, `<= 1024` chars (best under 300). Front-load one trigger per distinct branch; say *when* to use the skill, never a step summary.
- **Outcome and contract over fixed recipes:** state the user outcome, the exact contracts callers rely on (data shapes, reply formats, invariants), and how to verify done — leave implementation open so capable models find the best path instead of filling boilerplate.
- **Prune broad style rules and templates:** delete generic formatting, coding-style, or layout prescriptions one at a time until removing a line changes results. For pages or visuals people see, design on demand from the content and any project `DESIGN.md`, and require opening the rendered result (desktop + mobile, light + dark) to fix the weakest part rather than shipping one fixed template or canned theme menu.
- **Positive targets and independent judgment:** name what to do ("write one-line comments") rather than banning the alternative; state that the agent should weigh challenges on evidence, keep internal notes out of user-facing messages, and on a partial blocker finish the unblocked work and report what is open.
- **Scoped checks:** run targeted checks for what changed while iterating, and the full suite once at the end.
- **Progressive disclosure:** keep the static core short (`< 500` lines). Move branch-only detail into `references/<part>.md` with a clear trigger line in `SKILL.md`; turn deterministic mechanical work into a script. For a large knowledge area, make `SKILL.md` a ~100-line map pointing to focused `references/<area>.md` files (`<= 10,000` tokens each, sources credited).

Match the target repo's house shape (`agents/openai.yaml`, personal block, registries) when present.

**Done when** the folder holds `SKILL.md` plus only the files a step points to.

## 3. Test on a fresh agent

Run one trigger prompt on a fresh agent with the skill and without it. Keep a line only if it changes the result; delete no-op lines and fix any line misread. Also run the near prompt to confirm it does not trigger.

**Done when** a trigger prompt succeeds because of the skill and the near prompt stays off it.

## 4. Public route: clean check

Collect identifiers for this person and machine (including `~/.ssh/config` hosts) and scan the skill folder for leaks, private paths, emails, private IPs, and tokens:

```bash
skill=<skill folder>; me=$(mktemp)
{ git config user.name; git config user.email; gh api user -q .login; hostname; whoami
  awk '/^Host /{for(i=2;i<=NF;i++)print $i}' ~/.ssh/config; } 2>/dev/null | grep -vE '^$|[*?]' | sort -u > "$me"
grep -rniwE "$(paste -sd'|' "$me")" "$skill"
grep -rniE '\b[A-Za-z]:[/\][[:alnum:]]|/home/[a-z]|/Users/[a-z]|[[:alnum:]._%+-]+@[[:alnum:].-]+\.[a-z]{2,}|\b(10(\.[0-9]{1,3}){3}|192\.168(\.[0-9]{1,3}){2}|172\.(1[6-9]|2[0-9]|3[01])(\.[0-9]{1,3}){2})\b|ghp_|github_pat_|sk-[A-Za-z0-9]|AKIA|BEGIN [A-Z ]*PRIVATE KEY' "$skill"
```

Run the repo's own private-name test too, if it has one; replace any hit with a neutral placeholder.

**Done when** both searches are empty (or every match is an intentional placeholder).

## 5. Install and prove it

- **Public:** register the skill everywhere the repo's `AGENTS.md` requires (manifest, tests, docs, changelog), run the test suite once, ship through the repo's flow, and install with its installer — or, if the repo has no installer, copy the folder to `~/.agents/skills/<name>/`, `~/.claude/skills/<name>/`, and `~/.gemini/config/skills/<name>/`.
- **Local:** install the folder where that place's active hosts load skills: `.claude/skills/<name>/` and `~/.claude/skills/<name>/` for Claude Code; `.agents/skills/<name>/` and `~/.agents/skills/<name>/` for Codex, Pi, Cursor/Grok, DeepSeek Harness, and OpenCode; `.agents/skills/<name>/` and `~/.gemini/config/skills/<name>/` for Antigravity (see [harnesses.md](references/harnesses.md) for host-specific folders, Windows junction rules, and other hosts). Project skills live in the repo; machine skills stay local.

Prove a fresh agent discovers it via the harness's headless command in [harnesses.md](references/harnesses.md): `<headless command> "List the names of the skills you can use, one per line." < /dev/null | grep '<name>'`.

**Done when** the skill name prints from a fresh agent on every target machine.

## Report

Name to invoke, route, destination, the three trigger prompts and near prompt, clean-check result (public), and discovery proof per machine.

## Sources

Distilled from Matt Pocock's [writing-for-agents](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md) and [write-a-skill](https://github.com/mattpocock/skills/blob/ab7196a1584ac60688aeb63cf0b56a5114c4a6f3/skills/productivity/write-a-skill/SKILL.md), Anthropic's [skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md), obra's [writing-skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md), and OpenAI's [skill-creator](https://github.com/openai/skills/blob/main/skills/.system/skill-creator/SKILL.md).

## Personal instructions

<sigmaskills-custom>
</sigmaskills-custom>
