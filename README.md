# image-foldarizer

> Take a flat directory of named image files that have some counter and place then in subdirectories

[![Node.js CI](https://github.com/paazmaya/image-foldarizer/actions/workflows/linting-and-unit-testing.yml/badge.svg)](https://github.com/paazmaya/image-foldarizer/actions/workflows/linting-and-unit-testing.yml)
[![codecov](https://codecov.io/gh/paazmaya/image-foldarizer/branch/main/graph/badge.svg)](https://codecov.io/gh/paazmaya/image-foldarizer)
[![FOSSA Status](https://app.fossa.io/api/projects/git%2Bgithub.com%2Fpaazmaya%2Fimage-foldarizer.svg?type=shield)](https://app.fossa.io/projects/git%2Bgithub.com%2Fpaazmaya%2Fimage-foldarizer?ref=badge_shield)
[![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=paazmaya_image-foldarizer&metric=code_smells)](https://sonarcloud.io/dashboard?id=paazmaya_image-foldarizer)

Please note that the minimum supported version of [Node.js](https://nodejs.org/en/) is `24.12.0`, which is [the active Long Term Support (LTS) version](https://github.com/nodejs/Release#release-schedule).
Published releases are strict TypeScript-compiled ECMAScript modules (ESM) and include
JavaScript, declaration, and source-map files under `dist`. The package default export is
the same `foldarizer(directory, options)` function used by the command-line interface.

## Purpose

Renaming image files is already a pain to do, and once that has been done by looking at
the images and patch renaming to add meaningful names with counters in the end,
the last part (at least in my work flow) is to place those images in their own directories
for better organisation.

This tool will help in the last step, by looking at a single directory for media files that
have a counter at the end of the file name, organise them so that the base name of the file
without the counter will become the directory name in which the given set of images will be moved.

For example there would be a `images-and-media` directory with the following flat structure:

```sh
images-and-media/
  Nanbudo-Kisahalli.2010-03-20_33.mp4
  Nanbudo-Kisahalli.2010-03-20_34.mp4
  Nanbudo-Kisahalli.2010-03-20_36.mp4
  Nanbudo-Kisahalli.2010-03-20_38.mp4
  encode.log
```

After running `image-foldarizer images-and-media`, the structure will look like this:

```sh
images-and-media/
  Nanbudo-Kisahalli.2010-03-20/
    Nanbudo-Kisahalli.2010-03-20_33.mp4
    Nanbudo-Kisahalli.2010-03-20_34.mp4
    Nanbudo-Kisahalli.2010-03-20_36.mp4
    Nanbudo-Kisahalli.2010-03-20_38.mp4
  encode.log
```

File names themselves are not touched and files that do not match `/_\d+$/` for their basename
are not moved.

In case the target directory already exists AND has any files in it, the given group will be ignored.
**This might change in a future release.**

See also [`image-flatify`](https://github.com/paazmaya/image-flatify) for organising images with their creation date.

## Installation

```sh
[sudo] npm install --global image-foldarizer
```

## Command line options

```sh
image-foldarizer --help
```

```sh
image-foldarizer [options] <directory>

  -h, --help               Help and usage instructions
  -V, --version            Version number
  -v, --verbose            Verbose output, will print which file is currently being processed
  -n, --dry-run            Try it out without actually touching anything
  -E, --skip-existing      Skip when the group directory already exists
  -k, --keep-suffix        Keep the original suffix, as default is to lowercase
  -i, --initial-character  Files are only processed if they start with a character, as oppose to a number

Version 6.0.0
```

## Contributing

First thing to do is to file [an issue](https://github.com/paazmaya/image-foldarizer/issues).
Then possibly open a Pull Request for solving the given issue.
[Oxlint](https://oxc.rs/docs/guide/usage/linter.html) is used for linting the code, please use it by doing:

```sh
npm install
npm run typecheck
npm run build
npm run lint
```

Production code is written in strict TypeScript using the NodeNext module configuration.
The build emits ESM JavaScript, declarations, and source maps to `dist`; contributors do
not need a separate TypeScript runtime because published code is already compiled.
The generated `dist` directory is ignored by source control. Run
`npm run build` before explicitly packing or publishing; `.npmignore` ensures
the npm `files` allowlist still includes the compiled CLI and declarations.

Unit tests are written in TypeScript with the built-in
[`node:test`](https://nodejs.org/api/test.html) runner and can be executed with `npm test`.
Code coverage is inspected with [`c8`](https://github.com/bcoe/c8) and
can be executed with `npm run coverage` after running `npm test`.
Line coverage must remain at 100%.

The emitted package and CLI are release-tested on Node.js 24.12+, Bun 1.4.5+,
and Deno 2.9.10+. `npm run probe:runtimes` runs representative API and CLI
operations on all three runtimes. Deno receives read/write permission only for
the fixture directory used by the probe.

## Releasing

The repository uses `ignore-scripts=true`, so package lifecycle scripts are
disabled during install and publish. Before publishing:

1. Update the package version and this changelog.
2. Run `npm ci --ignore-scripts`, `npm run typecheck`, `npm run lint`,
   `npm test`, `npm run coverage`, and `npm run probe:runtimes`.
3. Run `npm run build` explicitly, then create a tarball with
   `npm pack --pack-destination <temporary-directory>`.
4. Inspect the tarball and confirm that `dist/index.js`, `dist/index.d.ts`, and
   executable `dist/bin/image-foldarizer.js` are included.
5. Publish the verified artifact with `npm publish --ignore-scripts`.

`prepack` builds the package only when scripts are explicitly enabled; normal
publishing in this repository requires the explicit build above.

## Version history

[Changes happening across different versions and upcoming changes are tracked in the `CHANGELOG.md` file.](CHANGELOG.md)

## License

Licensed under [the MIT license](LICENSE).

Copyright (c) [Juga Paazmaya](https://paazmaya.fi) <paazmaya@yahoo.com>

[![FOSSA Status](https://app.fossa.io/api/projects/git%2Bgithub.com%2Fpaazmaya%2Fimage-foldarizer.svg?type=large)](https://app.fossa.io/projects/git%2Bgithub.com%2Fpaazmaya%2Fimage-foldarizer?ref=badge_large)
