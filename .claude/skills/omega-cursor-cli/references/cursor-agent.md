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

| Wrapper flag       | Maps to                         |
| ------------------ | ------------------------------- |
| `--model MODEL`    | `--model MODEL`                 |
| `--mode plan\|ask` | `--mode plan` or `--mode ask`   |
| `--plan`           | `--plan` (read-only planning)   |
| `--json`           | `--output-format json`          |
| `--yolo`           | `--yolo` (auto-approve tools)   |
| `--trust`          | `--trust` (headless workspace)  |
| `--approve-mcps`   | `--approve-mcps`                |
| `--timeout-ms N`   | wrapper-side timeout (exit 124) |

## Model selection

Model IDs change frequently. **Do not hard-code bare names** like `claude-4.6-opus` — Cursor now exposes tiered IDs (effort, speed, thinking).

List models for your account:

```bash
cursor-agent --list-models
# or: agent models
```

Common patterns (verify with `--list-models` before scripting):

| Use case              | Example ID                 |
| --------------------- | -------------------------- |
| Let Cursor choose     | `auto`                     |
| Cursor agentic coding | `composer-2.5-fast`        |
| Balanced Claude       | `claude-4.6-sonnet-medium` |
| Strong Claude         | `claude-opus-4-8-high`     |
| Codex-style coding    | `gpt-5.3-codex`            |
| Google                | `gemini-3.1-pro`           |

Parameterized overrides (CLI bracket syntax):

```bash
cursor-agent --print --model 'claude-opus-4-8[context=1m,effort=high,fast=false]' "PROMPT"
```

For scripts that must survive catalog updates, prefer `--model auto`.

See [cursor.com/docs/models](https://cursor.com/docs/models) and [CLI parameters](https://cursor.com/docs/cli/reference/parameters).

## Setup

```bash
node .claude/skills/omega-cursor-cli/scripts/verify-setup.mjs
cursor-agent login   # one-time if auth check fails
```
