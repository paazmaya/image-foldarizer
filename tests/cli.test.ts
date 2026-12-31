/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

interface CommandResult {
  status: number | null;
  stdout: string;
  stderr: string;
}

const root: string = process.cwd();
const cli: string = path.join(root, 'dist', 'bin', 'image-foldarizer.js');
const packageJson: {
  version: string;
} = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')) as {
  version: string;
};

const runCli = (...args: string[]): CommandResult => {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    encoding: 'utf8'
  });

  return {
    status: result.status,
    stdout: result.stdout,
    stderr: result.stderr
  };
};

test('cli prints the package version', (): void => {
  const result: CommandResult = runCli('-V');

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), packageJson.version);
});

test('cli prints help when requested', (): void => {
  const result: CommandResult = runCli('--help');

  assert.equal(result.status, 0);
  assert.match(result.stdout, /image-foldarizer \[options\] <directory>/u);
});

test('cli prints help and fails when no directory is supplied', (): void => {
  const result: CommandResult = runCli();

  assert.equal(result.status, 1);
  assert.match(result.stderr, /^Directory not specified/u);
  assert.match(result.stdout, /image-foldarizer \[options\] <directory>/u);
});

test('cli rejects an unknown option', (): void => {
  const result: CommandResult = runCli('-g');

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Invalid option/u);
  assert.match(result.stdout, /image-foldarizer \[options\] <directory>/u);
});

test('cli rejects a directory that does not exist', (): void => {
  const result: CommandResult = runCli('not-here');

  assert.equal(result.status, 1);
  assert.match(result.stderr, /^Directory ".*not-here" does not exist/u);
});

test('cli rejects an input that is not a directory', (): void => {
  const result: CommandResult = runCli('package.json');

  assert.equal(result.status, 1);
  assert.match(result.stderr, /^Directory ".*package\.json" does not exist/u);
});

test('cli preserves every option during a dry run', (): void => {
  const result: CommandResult = runCli(
    '-vnEki',
    path.join('tests', 'fixtures')
  );

  assert.equal(result.status, 0);
  assert.match(result.stdout, /Would have moved total of 4 files/u);
  assert.match(result.stdout, /Moving Lynx-in-a-Zoo_1\.jpg --> Lynx-in-a-Zoo/u);
});

test('cli defaults options and reports a completed empty run', (): void => {
  const result: CommandResult = runCli(path.join('tests', '..'));

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), 'Moved total of 0 files');
});
