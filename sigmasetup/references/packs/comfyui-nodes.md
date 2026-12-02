# ComfyUI Custom Nodes pack setup

Source: [jtydhr88/comfyui-custom-node-skills](https://github.com/jtydhr88/comfyui-custom-node-skills) (`plugins/comfyui-custom-nodes/skills`), pinned to one commit. 9 skills, all named `comfyui-node-*`: basics, inputs, outputs, data types, advanced inputs, lifecycle, frontend, the V1 to V3 migration and packaging. License: MIT; each skill folder gets `LICENSE`.

- Plain instructions: no keys, MCP servers or scripts. The repo's `skill_test_nodes/` folder (example nodes) is not installed.
- The skills write nodes for a ComfyUI install the owner already has. Ask where it is (`ComfyUI/custom_nodes/`) only when a task needs to run a node.
- Start with `comfyui-node-basics` for a new node and `comfyui-node-migration` for a V1 node.
