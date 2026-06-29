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
- `--yolo` — auto-approve all tool calls (`cursor-agent --yolo`)
- `--trust` — trust workspace without prompting (headless only)
- `--approve-mcps` — auto-approve MCP server connections
- `--timeout-ms N` — wrapper-side timeout (exit code 124 on expiry)
- `--sandbox` — **deprecated** alias for `--yolo`

## Model notes

Prefer `auto` for durable scripts. Example explicit IDs (verify with `--list-models`):

- `composer-2.5-fast` — Cursor Composer (default fast tier)
- `claude-4.6-sonnet-medium` — balanced Claude
- `claude-opus-4-8-high` — strong Claude reasoning
- `gpt-5.3-codex` — OpenAI Codex

See `references/cursor-agent.md` for bracket override syntax and full guidance.
