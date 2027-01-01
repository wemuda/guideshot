# @guideshot/playwright

## 0.2.3

### Patch Changes

- 3e851a1: Clean up after an interrupted capture. Ctrl+C could crash the run and leave a `.stage-*` folder with half-finished pictures in the output directory.

## 0.2.2

### Patch Changes

- 5194cd2: Let `waitFor` with `state: 'detached'` pass when the target has already gone, so a recipe can wait for a loading state that may finish first.

## 0.2.1

### Patch Changes

- 79c9a1e: Wait for target geometry to settle before capturing instead of failing with `LAYOUT_UNSTABLE` on the first movement. Pages that are still changing after `timeoutMs` keep failing.

## 0.2.0

### Minor Changes

- b83d758: Batch compatible stateless recipes and explicitly reusable scenario states through one prepared browser page, reuse byte-identical compositions after a fresh scene validation, and retain isolated renderer pages across jobs.

### Patch Changes

- Updated dependencies [b83d758]
  - @guideshot/core@0.3.0

## 0.1.2

### Patch Changes

- Updated dependencies [57830f8]
  - @guideshot/core@0.2.0

## 0.1.1

### Patch Changes

- 43f0b0f: Publish the launch fixes with canonical hosted schemas and verified renderer output contracts.
- Updated dependencies [43f0b0f]
  - @guideshot/core@0.1.1
