#!/usr/bin/env node
/**
 * Verify omega-cursor-cli headless setup: Node, Cursor Agent CLI, and auth. No MCP required.
 * Exit 0 if all OK, 1 otherwise. Read-only.
 * Usage: node verify-setup.mjs
 */
import { execSync } from 'child_process';

const MIN_NODE_MAJOR = 18;

function checkNode() {
  const v = process.version.slice(1).split('.')[0];
  const major = Number.parseInt(v, 10);
  if (major >= MIN_NODE_MAJOR) return { ok: true };
  return { ok: false, message: `Node ${MIN_NODE_MAJOR}+ required; current: ${process.version}` };
}

function checkCursorAgentCLI() {
  const candidates = [
    { cmd: 'agent --version', how: 'agent' },
    { cmd: 'cursor-agent --version', how: 'cursor-agent' },
  ];
  for (const { cmd, how } of candidates) {
    try {
      execSync(cmd, { stdio: 'pipe', timeout: 5000 });
      return { ok: true, how };
    } catch {
      // try next candidate
    }
  }
  try {
    execSync('npx -y @cursor/agent --version', {
      stdio: 'pipe',
      timeout: 15000,
    });
    return { ok: true, how: 'npx @cursor/agent' };
  } catch {
    return {
      ok: false,
      message:
        'Cursor Agent CLI not found. Install: npm install -g @cursor/agent or use npx -y @cursor/agent',
    };
  }
}

function checkCursorAgentAuth() {
  const candidates = ['agent status', 'cursor-agent status'];
  for (const cmd of candidates) {
    try {
      const output = execSync(cmd, { stdio: 'pipe', timeout: 10000, encoding: 'utf8' });
      if (/logged in/i.test(output)) {
        return { ok: true, detail: output.trim().split('\n')[0] };
      }
    } catch {
      // try next candidate
    }
  }
  try {
    const output = execSync('npx -y @cursor/agent status', {
      stdio: 'pipe',
      timeout: 20000,
      encoding: 'utf8',
    });
    if (/logged in/i.test(output)) {
      return { ok: true, detail: output.trim().split('\n')[0] };
    }
  } catch {
    // fall through
  }
  return {
    ok: false,
    message: 'Not authenticated. Run: cursor-agent login',
  };
}

function main() {
  const report = [];
  let allOk = true;

  const nodeResult = checkNode();
  if (nodeResult.ok) {
    report.push('OK Node: ' + process.version);
  } else {
    report.push('MISSING Node: ' + nodeResult.message);
    allOk = false;
  }

  const cursorResult = checkCursorAgentCLI();
  if (cursorResult.ok) {
    report.push('OK Cursor Agent CLI: ' + (cursorResult.how || 'found'));
  } else {
    report.push('MISSING Cursor Agent CLI: ' + cursorResult.message);
    allOk = false;
  }

  if (cursorResult.ok) {
    const authResult = checkCursorAgentAuth();
    if (authResult.ok) {
      report.push('OK Cursor Agent auth: ' + (authResult.detail || 'logged in'));
    } else {
      report.push('MISSING Cursor Agent auth: ' + authResult.message);
      allOk = false;
    }
  }

  report.push(
    'Headless mode: no MCP config required. Use scripts/ask-cursor.mjs to run cursor-agent.'
  );
  report.push('Models: run cursor-agent --list-models to see IDs available to your account.');

  console.log(report.join('\n'));
  process.exit(allOk ? 0 : 1);
}

main();
