import { createServer, type RequestListener, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';

import { afterEach, describe, expect, it } from 'vitest';

import { ensureServer } from '../src/server.js';

describe('ensureServer', () => {
  const servers: Server[] = [];

  async function listen(handler: RequestListener): Promise<string> {
    const server = createServer(handler);
    servers.push(server);
    await new Promise<void>((resolve) =>
      server.listen(0, '127.0.0.1', resolve),
    );
    const { port } = server.address() as AddressInfo;
    return `http://127.0.0.1:${port}`;
  }

  async function close(server: Server): Promise<void> {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }

  afterEach(async () => {
    await Promise.all(servers.splice(0).map(close));
  });

  it('attaches to a running server that is slow to answer', async () => {
    const url = await listen((_request, response) => {
      setTimeout(() => response.end('ready'), 1_500);
    });

    const server = await ensureServer({
      config: { url },
      cwd: process.cwd(),
      fetch,
    });

    expect(server.owned).toBe(false);
  });

  it('gives up on a server that never answers after timeoutMs', async () => {
    const url = await listen(() => undefined);

    await expect(
      ensureServer({
        config: { url, timeoutMs: 100 },
        cwd: process.cwd(),
        fetch,
      }),
    ).rejects.toMatchObject({ code: 'SERVER_NOT_READY' });
  });

  it('fails without waiting when nothing is listening', async () => {
    const url = await listen(() => undefined);
    await Promise.all(servers.splice(0).map(close));
    const started = Date.now();

    await expect(
      ensureServer({ config: { url }, cwd: process.cwd(), fetch }),
    ).rejects.toMatchObject({ code: 'SERVER_NOT_READY' });
    expect(Date.now() - started).toBeLessThan(5_000);
  });
});
