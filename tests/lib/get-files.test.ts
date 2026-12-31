/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';

import getFiles from '../../dist/lib/get-files.js';

test('getFiles returns all fixture files', (): void => {
  const files: string[] = getFiles(path.join('tests', 'fixtures'), {
    verbose: true
  });

  assert.equal(files.length, 9);
});

test('getFiles can require a filename that starts with a non-number', (): void => {
  const files: string[] = getFiles(path.join('tests', 'fixtures'), {
    initChar: true
  });

  assert.equal(files.length, 8);
});
