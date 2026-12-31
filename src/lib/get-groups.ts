/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import path from 'node:path';

import type { FileGroups } from '../index.js';

const UNDERSCORE_NUMBERS = /_\d+$/u;

const getGroups = (files: string[]): FileGroups => {
  const groups: FileGroups = {};

  files.forEach((filepath: string): void => {
    const base: path.ParsedPath = path.parse(filepath);
    const nocounter: string = base.name.replace(UNDERSCORE_NUMBERS, '');

    if (nocounter === base.name) {
      return;
    }

    const existing: string[] | undefined = groups[nocounter];

    if (existing) {
      existing.push(filepath);
    }
    else {
      groups[nocounter] = [filepath];
    }
  });

  return groups;
};

export default getGroups;
