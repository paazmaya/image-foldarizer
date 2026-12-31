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

import moveFile, {
  toExtendedPath
} from '../../dist/lib/move-file.js';

test('moveFile adds a counter when the target file exists', (): void => {
  const result: string = moveFile(
    'move-file.test.ts',
    path.join('tests', 'lib'),
    { dryRun: true }
  );

  assert.equal(path.basename(result), 'move-file.test-1.ts');
});

test('moveFile preserves or lowercases the suffix as configured', (): void => {
  const source: string = path.join('tests', 'fixtures', 'UPPERCASE.FILESUFFIX');

  assert.equal(path.basename(moveFile(source, 'tests', {
    dryRun: true,
    keepSuffix: true
  })), 'UPPERCASE.FILESUFFIX');
  assert.equal(path.basename(moveFile(source, 'tests', {
    dryRun: true
  })), 'UPPERCASE.filesuffix');
});

test('moveFile renames the source to the target', (testContext): void => {
  const directory: string = fs.mkdtempSync(
    path.join(process.cwd(), '.move-file-test-')
  );
  testContext.after((): void => {
    fs.rmSync(directory, { recursive: true, force: true });
  });
  const source: string = path.join(directory, 'image_1.JPG');
  const targetDirectory: string = path.join(directory, 'target');
  fs.mkdirSync(targetDirectory);
  fs.writeFileSync(source, 'content');

  const target: string = moveFile(source, targetDirectory, {});

  assert.equal(target, path.join(targetDirectory, 'image_1.jpg'));
  assert.equal(fs.existsSync(source), false);
  assert.equal(fs.readFileSync(target, 'utf8'), 'content');
});

test('toExtendedPath prefixes long Windows paths exactly once', (): void => {
  const longPath = `C:\\${'a'.repeat(260)}`;
  const extended: string = toExtendedPath(longPath, 'win32');

  assert.match(extended, /^\\\\\?\\/u);
  assert.equal(toExtendedPath('short', 'win32'), 'short');
  assert.equal(toExtendedPath(extended, 'win32'), extended);
  assert.equal(toExtendedPath(longPath, 'linux'), longPath);
});
