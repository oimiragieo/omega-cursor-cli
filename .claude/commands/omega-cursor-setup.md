---
description: Verify omega-cursor-cli setup (Node + Cursor Agent CLI)
allowed-tools: Bash, Read
---

Run from project root:

```bash
node .claude/skills/omega-cursor-cli/scripts/verify-setup.mjs
```

If setup reports missing Cursor Agent CLI, install with:

```bash
# macOS / Linux / WSL
curl https://cursor.com/install -fsS | bash

# Windows PowerShell
irm 'https://cursor.com/install?win32=true' | iex
```

If authentication is needed, run `cursor-agent login` or set `CURSOR_API_KEY`.
