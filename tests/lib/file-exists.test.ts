/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import fileExists from '../../dist/lib/file-exists.js';

test('fileExists distinguishes existing and missing paths', (): void => {
  assert.equal(fileExists('package.json'), true);
  assert.equal(fileExists(`not-existing-${Date.now()}`), false);
});
