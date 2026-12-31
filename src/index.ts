/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import getFiles from './lib/get-files.js';
import getGroups from './lib/get-groups.js';
import handleGroups from './lib/handle-groups.js';

export interface FoldarizerOptions {
  verbose?: boolean;
  dryRun?: boolean;
  skipExisting?: boolean;
  keepSuffix?: boolean;
  initChar?: boolean;
}

export type FileGroups = Record<string, string[]>;
export type FoldarizerResult = void;

const foldarizer = (
  directory: string,
  options: FoldarizerOptions
): FoldarizerResult => {
  const files: string[] = getFiles(directory, options);
  const groups: FileGroups = getGroups(files);

  if (options.verbose) {
    console.log(`Moving under ${Object.keys(groups).length} groups`);
  }

  const countFiles: number = handleGroups(directory, groups, options);

  if (options.dryRun) {
    console.log(`Would have moved total of ${countFiles} files, but did not due to dry-run`);
  }
  else {
    console.log(`Moved total of ${countFiles} files`);
  }
};

export default foldarizer;
