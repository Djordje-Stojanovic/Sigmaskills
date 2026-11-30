# Hosts

SigmaCourse works the same on every agent harness. Three things change: how a skill is called, how agents run in parallel, and how the unattended run starts. Find the harness the user runs (the one they name, else your own tools and slash commands, else ask once). When you do not know it well, read its docs: the context7 MCP, a web search, or a fast research subagent. SigmaLoop owns the unattended-run prompt and does the same for its host file.

How each harness calls a skill, starts parallel agents and runs headless: [harnesses.md](harnesses.md). Where none starts agents, run one job at a time.

## Personas on any host

A persona runs as a headless session from a folder outside the course repo, with no tools, no extra servers, and the persona file as its system prompt or instructions. Exclude every global rule file the account loads (`CLAUDE.md`, `AGENTS.md`): a global writing rule flattens the persona's voice. One launcher script per persona.
