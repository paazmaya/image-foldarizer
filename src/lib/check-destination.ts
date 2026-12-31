/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import fs from 'node:fs';

import type { FoldarizerOptions } from '../index.js';
import isEmptyFolder from './is-empty-folder.js';

const checkDestination = (
  targetDir: string,
  options: FoldarizerOptions
): boolean => {
  let stat: fs.Stats;

  try {
    stat = fs.statSync(targetDir);
  }
  catch {
    if (!options.dryRun) {
      fs.mkdirSync(targetDir);
    }

    return true;
  }

  if (stat.isDirectory()) {
    if (options.skipExisting) {
      return isEmptyFolder(targetDir, options);
    }

    return true;
  }

  return false;
};

export default checkDestination;
