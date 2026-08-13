# Cursor Agent CLI reference

The wrapper invokes `agent` / `cursor-agent` in headless mode:

```bash
cursor-agent --print --output-format text "PROMPT"
```

Equivalent via this repo:

```bash
node .claude/skills/omega-cursor-cli/scripts/ask-cursor.mjs "PROMPT"
```

## Wrapper flags

| Wrapper flag                  | Maps to                         |
| ----------------------------- | ------------------------------- |
| `--model MODEL`               | `--model MODEL`                 |
| `--mode plan\|ask`            | `--mode plan` or `--mode ask`   |
| `--plan`                      | `--plan` (read-only planning)   |
| `--json`                      | `--output-format json`          |
| `--yolo`                      | `--yolo` (auto-approve tools)   |
| `--trust`                     | `--trust` (headless workspace)  |
| `--approve-mcps`              | `--approve-mcps`                |
| `--sandbox enabled\|disabled` | `--sandbox enabled\|disabled`   |
| `--timeout-ms N`              | wrapper-side timeout (exit 124) |

`--sandbox` is **not** auto-approve. Use `--yolo` (alias for `--force`) to auto-approve tool calls. Official CLI also documents `--stream-partial-output`, `--worktree`, and `CURSOR_API_KEY` — see [CLI parameters](https://cursor.com/docs/cli/reference/parameters).

## Model selection

Model IDs change frequently. Prefer flat slugs from `--list-models` (effort/thinking/fast tiers are baked into the ID).

List models for your account:

```bash
cursor-agent --list-models
# or: agent models
```

Common patterns (verify with `--list-models` before scripting; catalog checked 2026-08-13 against CLI `2026.08.11`):

| Use case              | Example ID                        |
| --------------------- | --------------------------------- |
| Let Cursor choose     | `auto`                            |
| Cursor agentic coding | `composer-2.5-fast`               |
| Balanced Claude       | `claude-sonnet-5-thinking-medium` |
| Strong Claude         | `claude-opus-5-thinking-high`     |
| Codex-style coding    | `gpt-5.3-codex`                   |
| GPT Sol               | `gpt-5.6-sol-high`                |
| Cursor Grok           | `cursor-grok-4.6-high`            |
| Google                | `gemini-3.7-flash-high`           |

For scripts that must survive catalog updates, prefer `--model auto`.

See [cursor.com/docs/models](https://cursor.com/docs/models) and [CLI parameters](https://cursor.com/docs/cli/reference/parameters).

## Setup

```bash
# macOS / Linux / WSL
curl https://cursor.com/install -fsS | bash

# Windows PowerShell
irm 'https://cursor.com/install?win32=true' | iex

node .claude/skills/omega-cursor-cli/scripts/verify-setup.mjs
cursor-agent login   # or: export CURSOR_API_KEY=...
```
