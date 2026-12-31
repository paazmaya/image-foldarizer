/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import fs from 'node:fs';

import type { FoldarizerOptions } from '../index.js';

const isEmptyFolder = (
  targetDir: string,
  options: FoldarizerOptions
): boolean => {
  const subfiles: string[] = fs.readdirSync(targetDir);

  if (options.verbose) {
    console.log(`Target directory (${targetDir}) exists and contains ${subfiles.length} files`);
  }

  return subfiles.length === 0;
};

export default isEmptyFolder;
