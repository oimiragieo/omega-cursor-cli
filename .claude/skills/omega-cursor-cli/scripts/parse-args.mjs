/**
 * Pure argument parser for ask-cursor.mjs.
 * Strict flag handling: throws on unknown options, missing values, and invalid types.
 * Exported for unit testing without spawning a process.
 */
export function assertNonEmptyPrompt(prompt) {
  if (!prompt || !prompt.trim()) {
    throw new Error('Prompt is required');
  }
}

/**
 * Parse CLI argv into structured options.
 * The `--` sentinel passes everything after it verbatim as the prompt.
 *
 * @param {string[]} argv - process.argv.slice(2)
 * @returns {{ prompt: string, model: string, outputJson: boolean, yolo: boolean, trust: boolean, approveMcps: boolean, mode: string, plan: boolean, sandbox: string, timeoutMs: number, help: boolean }}
 */
export function parseCliArgs(argv) {
  const opts = {
    model: '',
    outputJson: false,
    yolo: false,
    trust: false,
    approveMcps: false,
    mode: '',
    plan: false,
    sandbox: '',
    timeoutMs: 0,
    help: false,
    prompt: '',
  };

  const promptParts = [];
  let readPromptVerbatim = false;

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];

    if (readPromptVerbatim) {
      promptParts.push(token);
      continue;
    }

    if (token === '--') {
      readPromptVerbatim = true;
      continue;
    }
    if (token === '--help' || token === '-h') {
      opts.help = true;
      continue;
    }
    if (token === '--json') {
      opts.outputJson = true;
      continue;
    }
    if (token === '--yolo') {
      opts.yolo = true;
      continue;
    }
    if (token === '--sandbox') {
      const value = argv[i + 1];
      if (!value || value.startsWith('-')) {
        throw new Error(
          'Missing value for --sandbox; expected enabled or disabled (use --yolo for auto-approve)'
        );
      }
      const sandbox = value.trim().toLowerCase();
      if (sandbox !== 'enabled' && sandbox !== 'disabled') {
        throw new Error('Invalid value for --sandbox; expected enabled or disabled');
      }
      opts.sandbox = sandbox;
      i++;
      continue;
    }
    if (token === '--trust') {
      opts.trust = true;
      continue;
    }
    if (token === '--approve-mcps') {
      opts.approveMcps = true;
      continue;
    }
    if (token === '--plan') {
      opts.plan = true;
      continue;
    }
    if (token === '--mode') {
      const value = argv[i + 1];
      if (!value || value.startsWith('-')) {
        throw new Error('Missing value for --mode');
      }
      const mode = value.trim().toLowerCase();
      if (mode !== 'plan' && mode !== 'ask') {
        throw new Error('Invalid value for --mode; expected plan or ask');
      }
      opts.mode = mode;
      i++;
      continue;
    }
    if (token === '--model' || token === '-m') {
      const value = argv[i + 1];
      if (!value || value.startsWith('-')) {
        throw new Error('Missing value for --model');
      }
      opts.model = value.trim();
      i++;
      continue;
    }
    if (token === '--timeout-ms') {
      const value = argv[i + 1];
      const parsed = Number.parseInt(value || '', 10);
      if (!Number.isInteger(parsed) || parsed <= 0) {
        throw new Error('Invalid value for --timeout-ms; expected a positive integer');
      }
      opts.timeoutMs = parsed;
      i++;
      continue;
    }
    if (token.startsWith('-')) {
      throw new Error(`Unknown option: ${token}`);
    }
    promptParts.push(token);
  }

  opts.prompt = promptParts.join(' ').trim();
  return opts;
}
