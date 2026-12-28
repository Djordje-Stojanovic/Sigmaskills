import { PassThrough } from 'node:stream';

/** A fake terminal. `static` sends the input as line commands. */
export function createTerminalIo(input, options = {}) {
  const stdin = new PassThrough();
  stdin.isTTY = options.tty ?? false;
  stdin.isRaw = false;
  const rawModes = [];
  stdin.setRawMode = (enabled) => {
    rawModes.push(enabled);
    stdin.isRaw = enabled;
  };

  const stdout = new PassThrough();
  stdout.isTTY = options.tty ?? false;
  stdout.columns = options.columns ?? 100;
  stdout.rows = 30;
  stdout.getColorDepth = () => 24;

  const stderr = new PassThrough();
  let out = '';
  let err = '';
  stdout.setEncoding('utf8');
  stderr.setEncoding('utf8');
  stdout.on('data', (chunk) => {
    out += chunk;
    options.onStdout?.(chunk, out, stdin);
  });
  stderr.on('data', (chunk) => {
    err += chunk;
  });

  if (!options.manualInput) queueMicrotask(() => stdin.end((options.static || !stdin.isTTY || options.forceNoColor || options.colorDepth === 1 || options.env?.CI) ? commandLines(input) : input));

  const env = { ...(options.env ?? process.env), CI: options.env?.CI ?? '' };
  delete env.NO_COLOR;
  if (options.tty && (!env.TERM || env.TERM === 'dumb')) {
    env.TERM = 'xterm-256color';
  }

  return {
    stdin,
    stdout,
    stderr,
    env,
    getStdout: () => out,
    getStderr: () => err,
    getRawModes: () => rawModes,
  };
}

// Translate legacy keyboard scenarios into the equivalent line commands.
// Dedicated plain-mode tests use literal command lines instead.
export function commandLines(keys) {
  const names = { '\x1b[A': 'up', '\x1b[B': 'down', '\x1b': 'esc', '\x03': '\x03', '\r': 'enter', '\n': 'enter', ' ': 'space', '\t': 'tab', '\x7f': 'backspace' };
  return (keys.match(/\x1b\[[AB]|[\s\S]/g) || []).map((key) => names[key] || key).join('\n') + '\n';
}
