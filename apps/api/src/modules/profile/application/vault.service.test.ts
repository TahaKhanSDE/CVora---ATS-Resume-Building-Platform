import assert from "node:assert/strict";
import test from "node:test";

import { InMemoryMasterVaultRepository } from "../adapters/in-memory-vault.repo.js";
import { MasterVaultService } from "./vault.service.js";

const userId = "00000000-0000-7000-8000-000000000001";
const profile = {
  schema_version: "1.0.0" as const,
  basics: { name: "Asha Verma" }
};

test("creates a vault and enforces optimistic concurrency", async () => {
  const service = new MasterVaultService(new InMemoryMasterVaultRepository());
  const created = await service.replaceProfile({ data: profile, ifMatch: undefined, userId });

  assert.equal(created.snapshot.version, 1);
  assert.equal(created.etag, 'W/"profile-1"');

  await assert.rejects(
    service.replaceProfile({ data: profile, ifMatch: 'W/"profile-0"', userId }),
    { code: "profile_version_conflict" }
  );
});

test("rejects a profile that does not satisfy the canonical resume schema", async () => {
  const service = new MasterVaultService(new InMemoryMasterVaultRepository());

  await assert.rejects(
    service.replaceProfile({ data: { schema_version: "1.0.0", basics: { name: "" } }, ifMatch: undefined, userId }),
    { code: "validation_failed" }
  );
});
