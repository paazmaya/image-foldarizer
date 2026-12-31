/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import path from 'node:path';

import type {
  FileGroups,
  FoldarizerOptions
} from '../index.js';
import checkDestination from './check-destination.js';
import moveFile from './move-file.js';

const handleGroups = (
  directory: string,
  groups: FileGroups,
  options: FoldarizerOptions
): number => {
  const keys: string[] = Object.keys(groups);
  let countFiles = 0;

  keys.forEach((key: string): void => {
    const targetDir: string = path.join(directory, key);

    if (checkDestination(targetDir, options)) {
      const fileGroup: string[] = groups[key];
      countFiles += fileGroup.length;
      fileGroup.forEach((filepath: string): void => {
        const target: string = moveFile(filepath, targetDir, options);

        if (options.verbose) {
          const inPath: string = path.relative(directory, filepath);
          const outPath: string = path.relative(directory, target);
          console.log(`Moving ${inPath} --> ${outPath}`);
        }
      });
    }
  });

  return countFiles;
};

export default handleGroups;
