---
'@guideshot/playwright': patch
---

Wait for target geometry to settle before capturing instead of failing with `LAYOUT_UNSTABLE` on the first movement. Pages that are still changing after `timeoutMs` keep failing.
