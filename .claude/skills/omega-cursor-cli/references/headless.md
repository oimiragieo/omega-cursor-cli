# Headless Cursor Agent

Use the wrapper script from project root:

```bash
node .claude/skills/omega-cursor-cli/scripts/ask-cursor.mjs "PROMPT"
```

Direct equivalent:

```bash
cursor-agent --print --output-format text "PROMPT"
```

## Wrapper options

- `--model MODEL` — forwarded to `cursor-agent --model` (use `cursor-agent --list-models` for current IDs)
- `--mode plan|ask` — read-only planning or Q&A mode
- `--plan` — shorthand for `--mode plan`
- `--json` — maps to `--output-format json`
- `--yolo` — auto-approve all tool calls (`cursor-agent --yolo` / `--force`)
- `--trust` — trust workspace without prompting (headless only)
- `--approve-mcps` — auto-approve MCP server connections
- `--sandbox enabled|disabled` — forwarded to `cursor-agent --sandbox` (command sandboxing; **not** auto-approve)
- `--timeout-ms N` — wrapper-side timeout (exit code 124 on expiry)

## Model notes

Prefer `auto` for durable scripts. Example explicit IDs (verify with `--list-models`):

- `composer-2.5-fast` — Cursor Composer (fast tier)
- `claude-sonnet-5-thinking-medium` — balanced Claude
- `claude-opus-5-thinking-high` — strong Claude reasoning
- `gpt-5.3-codex` — OpenAI Codex
- `gpt-5.6-sol-high` / `cursor-grok-4.6-high` / `gemini-3.7-flash-high` — other families

See `references/cursor-agent.md` for full guidance. Official headless docs: [cursor.com/docs/cli/headless](https://cursor.com/docs/cli/headless).
