# Installation

1. Install Node.js 18+.
2. Install Cursor Agent CLI (official installer — the npm package `@cursor/agent` is not published):

```bash
# macOS, Linux, WSL
curl https://cursor.com/install -fsS | bash

# Windows (PowerShell)
irm 'https://cursor.com/install?win32=true' | iex
```

Add `~/.local/bin` to your PATH if the installer prompts you, then verify with `agent --version`.

3. Verify setup:

```bash
node .claude/skills/omega-cursor-cli/scripts/verify-setup.mjs
```

4. Authenticate if needed:

```bash
cursor-agent login
# or for CI / headless: export CURSOR_API_KEY=...
```

Update later with `agent update`.
