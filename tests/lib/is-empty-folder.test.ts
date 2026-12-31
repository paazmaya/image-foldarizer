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

import isEmptyFolder from '../../dist/lib/is-empty-folder.js';

test('isEmptyFolder recognizes an empty directory', (): void => {
  const directory: string = fs.mkdtempSync(
    path.join(process.cwd(), '.empty-folder-test-')
  );

  try {
    assert.equal(isEmptyFolder(directory, {}), true);
  }
  finally {
    fs.rmdirSync(directory);
  }
});

test('isEmptyFolder recognizes a populated directory verbosely', (): void => {
  assert.equal(isEmptyFolder('tests', { verbose: true }), false);
});
