import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { fileURLToPath } from "node:url";

import { ResumeSchema } from "./resume.zod.js";

const samplePath = fileURLToPath(new URL("../examples/sample-resume.json", import.meta.url));
const sampleResume: unknown = JSON.parse(await readFile(samplePath, "utf8"));

test("accepts the documented sample resume", () => {
  const result = ResumeSchema.safeParse(sampleResume);

  assert.equal(result.success, true);
});

test("rejects unknown properties so resume data cannot drift silently", () => {
  const result = ResumeSchema.safeParse({
    ...sampleResume,
    unverified_claim: "This field is not part of the canonical schema"
  });

  assert.equal(result.success, false);
});
