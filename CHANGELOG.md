# Changelog

## [Unreleased]

- Docs/harness: sync with Cursor CLI `2026.08.11` and official docs (Exa research 2026-08-13).
- Install: replace dead `npm install -g @cursor/agent` / `npx @cursor/agent` paths with `curl https://cursor.com/install` (Windows: `irm … | iex`).
- Feat: `--sandbox enabled|disabled` now forwards to `cursor-agent --sandbox` (no longer a deprecated `--yolo` alias).
- Auth: document `CURSOR_API_KEY`; `verify-setup.mjs` accepts it as authenticated.
- Docs: refresh model examples to live catalog IDs (`claude-sonnet-5-thinking-medium`, `claude-opus-5-thinking-high`, `gpt-5.6-sol-high`, `cursor-grok-4.6-high`, `gemini-3.7-flash-high`); drop unreliable bracket-override guidance.
- Docs: GitHub Actions example uses curl install + `CURSOR_API_KEY` instead of `CURSOR_TOKEN` / npm.

- Docs: refresh model guidance for tiered Cursor IDs (`composer-2.5-fast`, `claude-4.6-sonnet-medium`, `claude-opus-4-8-high`); remove stale bare IDs (`claude-4.6-opus`, `composer-1.5`).
- Docs: document bracket model override syntax, `--list-models`, and expanded model families (Grok, Kimi, GLM).
- Docs: fix Copilot CLI section — this wrapper invokes Cursor Agent, not Copilot.
- Docs: expand `references/cursor-agent.md`; sync SKILL, headless, commands, and cursor rules with harness flags.
- Feat: add `--mode plan|ask` and `--plan` passthrough to `cursor-agent`.
- Feat: `verify-setup.mjs` now checks Cursor Agent auth via `status` / `whoami`.
- Fix: sync `ask-cursor.mjs` USAGE with `--approve-mcps` and model listing hint.
- Test: add coverage for `--approve-mcps`, `--mode`, `--plan`; update examples to current model IDs.

- Fix: rename `--sandbox` wrapper flag to `--yolo` (matching `cursor-agent --yolo`); `--sandbox` kept as a deprecated alias with a warning. `--force` was the wrong mapping — `--yolo` is the correct alias per the cursor-agent help.
- Fix: `--sandbox` in cursor-agent takes a value (`enabled`/`disabled`) and is unrelated to auto-approval; using `--yolo` eliminates the naming collision.
- Feat: add `--trust` flag mapping to `cursor-agent --trust` (trust workspace without prompting, headless-only).
- Fix: add `escapeCmdExeArg` to escape `%` in prompts passed through `cmd.exe` on Windows, preventing environment variable expansion.
- Fix: integration tests now stub both `agent` and `cursor-agent` shims so the first fallback candidate resolves immediately; `spawnSync` timeout raised to 30 s.
- Fix: stdin byte-limit calculation now uses 1-byte newlines consistently (matching `lines.join('\\n')`), removing the Windows-only 2-byte miscalculation.
- Fix: `process.exit(1)` in the stdin `close` handler replaced with `process.exitCode = 1` so buffered stderr is flushed before process termination.
- Fix: `verify-setup.mjs` now checks `agent --version` first, matching the fallback order in `getExecutables()`.
- Fix: CI workflow now runs `changelog:check`, consistent with `test:ci` in `package.json`.
- Fix: removed dead `format-output.mjs` (exported function was never imported).
- Docs: document `CURSOR_AGENT_CMD_PATH` and `ASK_CURSOR_MAX_STDIN_BYTES` environment variables in README.

## 2.0.0 — Cursor headless skill (no MCP)

- Portable `.claude` skill that runs Cursor Agent CLI in headless mode via scripts.
- Scripts: `ask-cursor.mjs` and `verify-setup.mjs`.
- Commands: `/analyze`, `/sandbox`, `/brainstorm`, `/omega-cursor`, `/omega-cursor-setup`.
- References: installation, auth, headless, copy-and-run, cursor, codex-like agents, antigravity, vscode, copilot-cli.
