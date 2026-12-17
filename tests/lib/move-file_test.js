/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import path from 'node:path';

import tape from 'tape';
import moveFile, { toExtendedPath } from '../../lib/move-file.js';

tape('moveFile will notice when target file exists', (test) => {
  test.plan(1);

  const options = {
    verbose: false,
    dryRun: true,
    initChar: false
  };
  const filepath = 'move-file_test.js';
  const targetDir = 'tests/lib';

  const result = moveFile(filepath, targetDir, options);

  test.equal(path.basename(result), 'move-file_test-1.js');
});

tape('moveFile keeps file suffix uppercase', (test) => {
  test.plan(1);

  const options = {
    verbose: false,
    dryRun: true,
    keepSuffix: true
  };
  const filepath = 'tests/fixtures/UPPERCASE.FILESUFFIX';
  const targetDir = 'tests';

  const result = moveFile(filepath, targetDir, options);

  test.equal(path.basename(result), 'UPPERCASE.FILESUFFIX');
});

tape('moveFile lowercases file suffix by default', (test) => {
  test.plan(1);

  const options = {
    verbose: false,
    dryRun: true
  };
  const filepath = 'tests/fixtures/UPPERCASE.FILESUFFIX';
  const targetDir = 'tests';

  const result = moveFile(filepath, targetDir, options);

  test.equal(path.basename(result), 'UPPERCASE.filesuffix');
});

tape('toExtendedPath prefixes long Windows paths once', (test) => {
  test.plan(3);

  const longPath = `C:\\${'a'.repeat(260)}`;
  const extended = toExtendedPath(longPath, 'win32');

  test.ok(extended.startsWith('\\\\?\\'));
  test.equal(toExtendedPath('short', 'win32'), 'short');
  test.equal(toExtendedPath(extended, 'win32'), extended);
});
