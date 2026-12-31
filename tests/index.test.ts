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

import foldarizer from '../dist/index.js';

const temporaryDirectory = (): string => fs.mkdtempSync(
  path.join(process.cwd(), '.image-foldarizer-test-')
);

test('the default export is a function with two parameters', (): void => {
  assert.equal(typeof foldarizer, 'function');
  assert.equal(foldarizer.length, 2);
});

test('foldarizer reports and preserves files during a dry run', (
  testContext
): void => {
  const directory: string = temporaryDirectory();
  const output: string[] = [];
  const originalLog: typeof console.log = console.log;
  testContext.after((): void => {
    fs.rmSync(directory, { recursive: true, force: true });
  });
  fs.writeFileSync(path.join(directory, 'image_1.JPG'), '');
  fs.writeFileSync(path.join(directory, 'image_2.jpg'), '');
  console.log = (...values: unknown[]): void => {
    output.push(values.join(' '));
  };

  try {
    foldarizer(directory, {
      verbose: true,
      dryRun: true
    });
  }
  finally {
    console.log = originalLog;
  }

  assert.equal(fs.existsSync(path.join(directory, 'image_1.JPG')), true);
  assert.match(output.join('\n'), /Reading directory/);
  assert.match(output.join('\n'), /Moving under 1 groups/);
  assert.match(output.join('\n'), /Moving image_1\.JPG --> image\/image_1\.jpg/);
  assert.match(output.join('\n'), /Would have moved total of 2 files/);
});

test('foldarizer moves files and reports the completed count', (
  testContext
): void => {
  const directory: string = temporaryDirectory();
  const source: string = path.join(directory, 'photo_1.JPG');
  const target: string = path.join(directory, 'photo', 'photo_1.jpg');
  const output: string[] = [];
  const originalLog: typeof console.log = console.log;
  testContext.after((): void => {
    fs.rmSync(directory, { recursive: true, force: true });
  });
  fs.writeFileSync(source, 'photo');
  console.log = (...values: unknown[]): void => {
    output.push(values.join(' '));
  };

  try {
    foldarizer(directory, {});
  }
  finally {
    console.log = originalLog;
  }

  assert.equal(fs.existsSync(source), false);
  assert.equal(fs.readFileSync(target, 'utf8'), 'photo');
  assert.deepEqual(output, ['Moved total of 1 files']);
});
