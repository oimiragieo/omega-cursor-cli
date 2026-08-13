/**
 * Unit tests for ask-cursor.mjs arg parsing and command construction.
 * Run from repo root: node --test tests/ask-cursor.test.mjs
 */
import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  assertNonEmptyPrompt,
  parseCliArgs,
} from '../.claude/skills/omega-cursor-cli/scripts/parse-args.mjs';
import {
  buildCursorArgs,
  getExecutables,
} from '../.claude/skills/omega-cursor-cli/scripts/ask-cursor.mjs';

describe('parseCliArgs', () => {
  it('parses prompt and options', () => {
    const opts = parseCliArgs(['review this', '--model', 'auto', '--json', '--yolo']);
    assert.strictEqual(opts.prompt, 'review this');
    assert.strictEqual(opts.model, 'auto');
    assert.strictEqual(opts.outputJson, true);
    assert.strictEqual(opts.yolo, true);
  });

  it('parses --trust and --approve-mcps flags', () => {
    const opts = parseCliArgs(['prompt', '--trust', '--approve-mcps']);
    assert.strictEqual(opts.trust, true);
    assert.strictEqual(opts.approveMcps, true);
  });

  it('parses --mode and --plan flags', () => {
    const opts = parseCliArgs(['prompt', '--mode', 'ask', '--plan']);
    assert.strictEqual(opts.mode, 'ask');
    assert.strictEqual(opts.plan, true);
  });

  it('parses timeout and help flags', () => {
    const opts = parseCliArgs(['--timeout-ms', '5000', '--help']);
    assert.strictEqual(opts.timeoutMs, 5000);
    assert.strictEqual(opts.help, true);
  });

  it('supports prompt after -- sentinel', () => {
    const opts = parseCliArgs(['--model', 'composer-2.5-fast', '--', '--not-a-flag', 'value']);
    assert.strictEqual(opts.model, 'composer-2.5-fast');
    assert.strictEqual(opts.prompt, '--not-a-flag value');
  });

  it('throws on unknown option', () => {
    assert.throws(() => parseCliArgs(['--nope']), /Unknown option/);
  });

  it('throws on invalid timeout', () => {
    assert.throws(() => parseCliArgs(['--timeout-ms', '0']), /Invalid value for --timeout-ms/);
  });

  it('throws on invalid mode', () => {
    assert.throws(() => parseCliArgs(['--mode', 'agent']), /Invalid value for --mode/);
  });

  it('throws when --model is missing value', () => {
    assert.throws(() => parseCliArgs(['--model']), /Missing value for --model/);
  });

  it('parses --sandbox enabled|disabled', () => {
    const enabled = parseCliArgs(['prompt', '--sandbox', 'enabled']);
    assert.strictEqual(enabled.sandbox, 'enabled');
    assert.strictEqual(enabled.yolo, false);
    const disabled = parseCliArgs(['prompt', '--sandbox', 'disabled']);
    assert.strictEqual(disabled.sandbox, 'disabled');
  });

  it('rejects bare --sandbox (not a --yolo alias)', () => {
    assert.throws(
      () => parseCliArgs(['prompt', '--sandbox']),
      /Missing value for --sandbox.*--yolo/
    );
  });

  it('throws on invalid sandbox value', () => {
    assert.throws(() => parseCliArgs(['--sandbox', 'yolo']), /Invalid value for --sandbox/);
  });
});

describe('assertNonEmptyPrompt', () => {
  it('throws for empty prompt', () => {
    assert.throws(() => assertNonEmptyPrompt('  '), /Prompt is required/);
  });

  it('accepts non-empty prompt', () => {
    assert.doesNotThrow(() => assertNonEmptyPrompt('ok'));
  });
});

describe('buildCursorArgs', () => {
  it('constructs minimal args when only prompt provided', () => {
    const args = buildCursorArgs({
      prompt: 'hi',
      model: '',
      outputJson: false,
      yolo: false,
      trust: false,
      approveMcps: false,
      mode: '',
      plan: false,
      sandbox: '',
    });
    assert.deepStrictEqual(args, ['--print', '--output-format', 'text', 'hi']);
  });

  it('constructs required args and optional flags', () => {
    const args = buildCursorArgs({
      prompt: 'analyze file',
      model: 'claude-sonnet-5-thinking-medium',
      outputJson: true,
      yolo: true,
      trust: false,
      approveMcps: true,
      mode: 'plan',
      plan: false,
      sandbox: 'disabled',
    });
    assert.deepStrictEqual(args, [
      '--print',
      '--output-format',
      'json',
      '--yolo',
      '--approve-mcps',
      '--mode',
      'plan',
      '--sandbox',
      'disabled',
      '--model',
      'claude-sonnet-5-thinking-medium',
      'analyze file',
    ]);
  });

  it('includes --trust and --plan when set', () => {
    const args = buildCursorArgs({
      prompt: 'hi',
      model: '',
      outputJson: false,
      yolo: false,
      trust: true,
      approveMcps: false,
      mode: '',
      plan: true,
      sandbox: '',
    });
    assert.deepStrictEqual(args, ['--print', '--output-format', 'text', '--trust', '--plan', 'hi']);
  });
});

describe('getExecutables', () => {
  it('returns Windows-first candidates without npm package fallback', () => {
    const candidates = getExecutables(['--print', 'x'], true);
    assert.strictEqual(candidates[0].executable, 'cmd.exe');
    assert.deepStrictEqual(candidates[0].args.slice(0, 4), ['/d', '/s', '/c', 'agent']);
    assert.strictEqual(candidates[1].executable, 'cmd.exe');
    assert.deepStrictEqual(candidates[1].args.slice(0, 4), ['/d', '/s', '/c', 'cursor-agent']);
    assert.ok(!candidates.some((c) => JSON.stringify(c.args).includes('@cursor/agent')));
  });

  it('returns non-Windows candidates without npm package fallback', () => {
    const candidates = getExecutables(['--print', 'x'], false);
    assert.strictEqual(candidates[0].executable, 'agent');
    assert.strictEqual(candidates[1].executable, 'cursor-agent');
    assert.strictEqual(candidates.length, 2);
  });
});
