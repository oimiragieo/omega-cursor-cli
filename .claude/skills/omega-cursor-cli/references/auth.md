# Authentication

Cursor CLI supports browser login and API keys ([docs](https://cursor.com/docs/cli/reference/authentication)).

## Browser login (recommended)

```bash
cursor-agent login
# or: agent login
# Headless / no browser: NO_OPEN_BROWSER=1 cursor-agent login
```

Check status:

```bash
cursor-agent status
```

## API key (CI / automation)

Generate a key from [Cursor Dashboard → API Keys](https://cursor.com/dashboard/api), then:

```bash
export CURSOR_API_KEY=your_api_key_here
```

`verify-setup.mjs` treats a non-empty `CURSOR_API_KEY` as authenticated. The CLI also accepts `--api-key` (prefer the env var so keys stay out of process argv / shell history).
