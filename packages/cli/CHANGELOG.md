# @guideshot/cli

## 0.3.1

### Patch Changes

- 83c6361: Wait up to `server.timeoutMs` for a running server to answer instead of reporting it as unreachable after one second. A server that isn't running still fails immediately.

## 0.3.0

### Minor Changes

- b83d758: Batch compatible stateless recipes and explicitly reusable scenario states through one prepared browser page, reuse byte-identical compositions after a fresh scene validation, and retain isolated renderer pages across jobs.

### Patch Changes

- Updated dependencies [b83d758]
  - @guideshot/core@0.3.0

## 0.2.0

### Minor Changes

- 57830f8: Add bounded concurrent capture with configurable workers and exclusive scenario keys. Report the CLI version from package metadata so releases cannot drift from `guideshot --version`.

### Patch Changes

- Updated dependencies [57830f8]
  - @guideshot/core@0.2.0

## 0.1.3

### Patch Changes

- 6a82765: Remove superseded generated assets after capture or composition publishes a new manifest.

## 0.1.2

### Patch Changes

- d845120: Show live job progress while the capture command prepares, captures, and publishes screenshot output.

## 0.1.1

### Patch Changes

- 43f0b0f: Publish the launch fixes with canonical hosted schemas and verified renderer output contracts.
- Updated dependencies [43f0b0f]
  - @guideshot/core@0.1.1
