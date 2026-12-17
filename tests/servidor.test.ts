import { test } from "node:test";
import assert from "node:assert/strict";
import { createAppServer } from "../src/servidor.ts";
test("health, demo and POST endpoints", async () => {
  const srv = createAppServer();
  await new Promise<void>(r => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(h, { ok: true, agente: "ara1233", porta: 12330 });
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.ok(d.items.length >= 3 && d.summary);
    const page = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(page.includes('data-lang="es"'));
  } finally { srv.close(); }
});
