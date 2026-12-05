# dump/

One file per Sigma skill, for chats that cannot install skills (ChatGPT, Claude.ai, Gemini on the web).

Open `dump/<skill>.md`, copy all of it, and paste it as the system prompt, custom instructions or first message. Each file is the skill's `SKILL.md` with every `references/` file and text asset merged in, so nothing has to be loaded later. Scripts are not included.

The files are generated: edit the skill folder, then run `npm run dump:build`. `npm test` fails when a file here is out of date. The npm package does not ship this folder.
