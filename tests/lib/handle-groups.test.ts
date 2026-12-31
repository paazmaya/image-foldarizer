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

import handleGroups from '../../dist/lib/handle-groups.js';

test('handleGroups returns zero for no groups', (): void => {
  assert.equal(handleGroups('tests', {}, {}), 0);
});

test('handleGroups counts files accepted by a missing target during dry run', (): void => {
  assert.equal(handleGroups('tests', {
    'does-not-exist': ['not-here.txt']
  }, {
    dryRun: true
  }), 1);
});

test('handleGroups logs accepted moves', (testContext): void => {
  const output: string[] = [];
  const originalLog: typeof console.log = console.log;
  testContext.after((): void => {
    console.log = originalLog;
  });
  console.log = (...values: unknown[]): void => {
    output.push(values.join(' '));
  };

  assert.equal(handleGroups('tests', {
    'Lynx-in-a-Zoo': ['tests/fixtures/Lynx-in-a-Zoo_1.jpg']
  }, {
    verbose: true,
    dryRun: true
  }), 1);
  assert.match(output.join('\n'), /Moving .* --> Lynx-in-a-Zoo/u);
});

test('handleGroups skips a populated existing target', (testContext): void => {
  const directory: string = fs.mkdtempSync(
    path.join(process.cwd(), '.handle-groups-test-')
  );
  testContext.after((): void => {
    fs.rmSync(directory, { recursive: true, force: true });
  });
  const target: string = path.join(directory, 'group');
  fs.mkdirSync(target);
  fs.writeFileSync(path.join(target, 'existing.txt'), '');

  assert.equal(handleGroups(directory, {
    group: ['missing.txt']
  }, {
    skipExisting: true
  }), 0);
});
