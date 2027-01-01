---
'@guideshot/playwright': patch
'@guideshot/renderer': patch
---

Clean up after an interrupted capture. Ctrl+C could crash the run and leave a `.stage-*` folder with half-finished pictures in the output directory.
