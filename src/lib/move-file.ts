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
import fileExists from './file-exists.js';

const toExtendedPath = (
  filePath: string,
  platform: NodeJS.Platform = process.platform
): string => {
  if (platform === 'win32' && filePath.length >= 260 && !filePath.startsWith('\\\\?\\')) {
    const resolved: string = path.resolve(filePath);
    return resolved.startsWith('\\\\?\\') ? resolved : `\\\\?\\${resolved}`;
  }

  return filePath;
};

const moveFile = (
  filepath: string,
  targetDir: string,
  options: FoldarizerOptions
): string => {
  const namemeta: path.ParsedPath = path.parse(filepath);
  const ext: string = options.keepSuffix ?
    namemeta.ext :
    namemeta.ext.toLowerCase();
  let target: string = path.join(targetDir, namemeta.name + ext);
  let suffixCounter = 1;

  while (fileExists(target)) {
    target = path.join(targetDir, `${namemeta.name}-${suffixCounter}${ext}`);
    ++suffixCounter;
  }

  if (!options.dryRun) {
    fs.renameSync(toExtendedPath(filepath), toExtendedPath(target));
  }

  return target;
};

export { toExtendedPath };
export default moveFile;
