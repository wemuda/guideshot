# @guideshot/playwright

The Chromium capture driver for GuideShot, built on Playwright Library.

```sh
pnpm add @guideshot/playwright playwright
pnpm exec playwright install chromium
```

```ts
import { playwrightDriver } from '@guideshot/playwright';

const driver = playwrightDriver({ timeoutMs: 15_000 });
```

Before each capture the driver waits until every target on the page has stopped moving, appearing, or disappearing. A page that is still changing after `timeoutMs` (10 seconds by default) fails with `LAYOUT_UNSTABLE`.

The driver can capture compatible recipe frames from one isolated, fully validated page state. Different prepared states continue to use separate browser contexts.

Requires Node.js 20 or newer. Licensed under the MIT License.
