/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import getGroups from '../../dist/lib/get-groups.js';

test('getGroups combines files with the same counter-free name', (): void => {
  assert.deepEqual(getGroups([
    'image_1.exe',
    'image_2.JPG',
    'image_3.gif',
    'image_4.png',
    'image.jpg'
  ]), {
    image: [
      'image_1.exe',
      'image_2.JPG',
      'image_3.gif',
      'image_4.png'
    ]
  });
});

test('getGroups ignores names without a trailing counter', (): void => {
  assert.deepEqual(getGroups(['image.jpg']), {});
});
