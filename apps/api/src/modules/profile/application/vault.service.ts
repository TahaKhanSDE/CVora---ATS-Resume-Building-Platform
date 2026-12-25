import { ResumeSchema } from "@truthprint/resume-schema";

import { ApplicationError, validationError } from "../../../shared/errors.js";
import { formatProfileEtag, parseProfileEtag, toProfileSnapshot } from "../domain/master-vault.js";
import type { MasterVaultRepository } from "../ports/vault.repo.js";

export class MasterVaultService {
  public constructor(private readonly repository: MasterVaultRepository) {}

  public async getProfile(userId: string) {
    const record = await this.repository.findByUserId(userId);
    return record === undefined ? undefined : toProfileSnapshot(record);
  }

  public async replaceProfile(input: { data: unknown; ifMatch: string | undefined; userId: string }) {
    const parsedEtag = parseProfileEtag(input.ifMatch);

    if (input.ifMatch !== undefined && parsedEtag === undefined) {
      throw new ApplicationError({
        code: "invalid_if_match",
        detail: "If-Match must contain the ETag returned by GET /v1/profile.",
        status: 400,
        title: "Invalid concurrency token"
      });
    }

    const parsedData = ResumeSchema.safeParse(input.data);

    if (!parsedData.success) {
      throw validationError(parsedData.error);
    }

    const record = await this.repository.replace({
      data: parsedData.data,
      expectedVersion: parsedEtag,
      userId: input.userId
    });

    if (record === "conflict") {
      throw new ApplicationError({
        code: "profile_version_conflict",
        detail: "The Master Vault changed in another session. Reload it before saving again.",
        status: 412,
        title: "Profile changed elsewhere"
      });
    }

    return {
      etag: formatProfileEtag(record.version),
      snapshot: toProfileSnapshot(record)
    };
  }
}
