# Instructions for coding agents

This repository holds a prompt for building small 3D browser games and three example games made with it.

- **Starting a new game:** the user wants you to follow `prompt/vibe-gaming.md` (everything below its `---` line) in a new, empty folder, not inside this repository.
- **Working on an example:** each folder in `examples/` is a separate Vite + three.js project. Run `npm install && npm run dev` inside that folder. Read its `README.md`, `GDD.md` and `assets.json` first.
- **Models:** GLB files go in `examples/<game>/public/assets/`, named after the ids in `assets.json`. They are not committed; never add them to Git. Missing models fall back to greybox, so the game must keep working without them.
- **Tests:** `tools/` in each example holds the original agent's bots and checks. They drive a local Chrome through `playwright-core` and expect a dev server on the port named in each script; do not download a browser.
- **Do not edit** the prompt block in `README.md`, `README.zh-CN.md`, `README.ja.md`, `README.vi.md` or `plugin/skills/vibe-gaming/SKILL.md`; change `prompt/vibe-gaming.md` and run `node scripts/sync-prompt.mjs`.
- **Skill and plugin:** `plugin/` is the Claude Code and Codex plugin (skill, `.mcp.json` for the Tripo MCP) listed by `.claude-plugin/marketplace.json`, which Codex also reads; the same `SKILL.md` is what `npx skills add` installs. `.codex-plugin/plugin.json` carries Codex's own Tripo MCP entry (OAuth client `studio-codex`) and a version that `scripts/sync-prompt.mjs` keeps equal to the prompt version. Text around its prompt block is skill-only and may differ from the prompt; never put a key or token in `.mcp.json`, users sign in with their own Tripo account.
