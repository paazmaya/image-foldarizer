/**
 * image-foldarizer
 * https://github.com/paazmaya/image-foldarizer
 *
 * Copyright (c) Juga Paazmaya <paazmaya@yahoo.com> (https://paazmaya.fi)
 * Licensed under the MIT license
 */

import fs from 'node:fs';

const fileExists = (filepath: string): boolean => {
  try {
    fs.statSync(filepath);

    return true;
  }
  catch {
    return false;
  }
};

export default fileExists;
