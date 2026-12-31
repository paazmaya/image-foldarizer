/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import fs from 'node:fs';
import path from 'node:path';

import type { FoldarizerOptions } from '../index.js';

const NOT_STARTING_NUMBER = /^\D/u;

const getFiles = (
  directory: string,
  options: FoldarizerOptions
): string[] => {
  if (options.verbose) {
    console.log(`Reading directory ${directory}`);
  }

  return fs.readdirSync(directory)
    .filter((item: string): boolean => {
      return options.initChar ?
        NOT_STARTING_NUMBER.test(item) :
        true;
    })
    .map((item: string): string => path.join(directory, item))
    .filter((item: string): boolean => {
      const stat: fs.Stats = fs.statSync(item);

      return stat.isFile();
    });
};

export default getFiles;
