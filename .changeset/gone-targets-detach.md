---
'@guideshot/playwright': patch
---

Let `waitFor` with `state: 'detached'` pass when the target has already gone, so a recipe can wait for a loading state that may finish first.
