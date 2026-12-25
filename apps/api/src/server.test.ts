import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import test from "node:test";

import { createApiServer } from "./server.js";

const profile = {
  schema_version: "1.0.0",
  basics: { name: "Asha Verma" }
};

test("the profile HTTP boundary creates, reads, and protects a Master Vault revision", async () => {
  const server = createApiServer();

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    const missing = await fetch(`${baseUrl}/v1/profile`);
    assert.equal(missing.status, 404);

    const created = await fetch(`${baseUrl}/v1/profile`, {
      body: JSON.stringify(profile),
      headers: {
        "content-type": "application/json",
        origin: "http://localhost:3000"
      },
      method: "PUT"
    });

    assert.equal(created.status, 200);
    assert.equal(created.headers.get("etag"), 'W/"profile-1"');
    assert.equal(created.headers.get("access-control-allow-origin"), "http://localhost:3000");

    const read = await fetch(`${baseUrl}/v1/profile`);
    assert.equal(read.status, 200);
    const snapshot = (await read.json()) as { data: unknown; updated_at: string; version: number };
    assert.deepEqual(snapshot.data, profile);
    assert.equal(snapshot.version, 1);
    assert.match(snapshot.updated_at, /^\d{4}-\d{2}-\d{2}T/);

    const staleSave = await fetch(`${baseUrl}/v1/profile`, {
      body: JSON.stringify(profile),
      headers: { "content-type": "application/json", "if-match": 'W/"profile-0"' },
      method: "PUT"
    });
    assert.equal(staleSave.status, 412);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => (error === undefined ? resolve() : reject(error))));
  }
});
