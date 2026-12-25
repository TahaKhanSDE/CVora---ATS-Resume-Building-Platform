import type { MasterVaultRecord } from "../domain/master-vault.js";
import type { MasterVaultRepository, ReplaceMasterVaultInput } from "../ports/vault.repo.js";

function cloneRecord(record: MasterVaultRecord): MasterVaultRecord {
  return {
    ...record,
    data: structuredClone(record.data),
    updatedAt: new Date(record.updatedAt)
  };
}

/**
 * Development-only adapter. Its data disappears when the API process stops and
 * must be replaced by the database team's implementation before deployment.
 */
export class InMemoryMasterVaultRepository implements MasterVaultRepository {
  private readonly records = new Map<string, MasterVaultRecord>();

  public async findByUserId(userId: string): Promise<MasterVaultRecord | undefined> {
    const record = this.records.get(userId);
    return record === undefined ? undefined : cloneRecord(record);
  }

  public async replace(input: ReplaceMasterVaultInput): Promise<MasterVaultRecord | "conflict"> {
    const current = this.records.get(input.userId);

    if (current === undefined && input.expectedVersion !== undefined) {
      return "conflict";
    }

    if (current !== undefined && input.expectedVersion !== current.version) {
      return "conflict";
    }

    const record: MasterVaultRecord = {
      data: structuredClone(input.data),
      updatedAt: new Date(),
      userId: input.userId,
      version: (current?.version ?? 0) + 1
    };

    this.records.set(input.userId, record);
    return cloneRecord(record);
  }
}
