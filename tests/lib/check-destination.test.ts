/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import checkDestination from '../../dist/lib/check-destination.js';

const localPath = (name: string): string => path.join(process.cwd(), name);

test('checkDestination does not create a missing directory in a dry run', (): void => {
  const directory: string = localPath(`.missing-destination-${process.pid}`);

  assert.equal(checkDestination(directory, { dryRun: true }), true);
  assert.equal(fs.existsSync(directory), false);
});

test('checkDestination creates a missing directory', (): void => {
  const directory: string = localPath(`.new-destination-${process.pid}`);

  fs.rmSync(directory, { recursive: true, force: true });
  assert.equal(checkDestination(directory, { verbose: true }), true);
  assert.equal(fs.statSync(directory).isDirectory(), true);
  fs.rmSync(directory, { recursive: true });
});

test('checkDestination handles existing directories according to skipExisting', (): void => {
  const empty: string = localPath(`.empty-destination-${process.pid}`);
  const populated: string = path.join('tests', 'fixtures');

  fs.mkdirSync(empty);
  try {
    assert.equal(checkDestination(empty, { skipExisting: true }), true);
    assert.equal(checkDestination(populated, {
      skipExisting: true,
      verbose: true
    }), false);
    assert.equal(checkDestination(populated, { skipExisting: false }), true);
  }
  finally {
    fs.rmdirSync(empty);
  }
});

test('checkDestination rejects an existing file', (): void => {
  assert.equal(checkDestination(path.join('tests', 'index.test.ts'), {}), false);
});
