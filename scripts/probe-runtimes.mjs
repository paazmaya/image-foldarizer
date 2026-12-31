import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const runtime = process.argv[2];
const output = path.join(root, '.runtime-probe');

if (!['node', 'bun', 'deno'].includes(runtime)) {
  throw new Error('Pass node, bun, or deno as the runtime to probe');
}

const binary = runtime === 'deno'
  ? process.env.DENO_BINARY || 'deno'
  : runtime;

const execute = (mode, args) => {
  const runtimeArgs = runtime === 'deno'
    ? mode === 'eval'
      ? ['eval', '--allow-read', '--allow-write', ...args]
      : ['run', '--allow-read', '--allow-write', ...args]
    : mode === 'eval'
      ? ['--eval', ...args]
      : args;
  const result = spawnSync(binary, runtimeArgs, {
    cwd: root,
    encoding: 'utf8'
  });

  if (result.status !== 0) {
    process.stderr.write(result.stderr);
    process.stdout.write(result.stdout);
    throw new Error(`${runtime} exited with status ${result.status}`);
  }

  return result.stdout.trim();
};

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

try {
  execute('eval', [
    'import foldarizer from "./dist/index.js"; if (typeof foldarizer !== "function") process.exit(1);'
  ]);
  const outputText = execute('run', [
    'dist/bin/image-foldarizer.js',
    '--dry-run',
    output
  ]);

  if (!outputText.includes('Would have moved total of 0 files')) {
    throw new Error(`${runtime} CLI returned unexpected output`);
  }

  console.log(`${runtime} package API and CLI probe passed`);
}
finally {
  rmSync(output, { recursive: true, force: true });
}
