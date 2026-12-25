import type { MasterVaultRecord } from "../domain/master-vault.js";

export type ReplaceMasterVaultInput = {
  data: MasterVaultRecord["data"];
  expectedVersion: number | undefined;
  userId: string;
};

/** Implement this port with the database team's profile repository adapter. */
export interface MasterVaultRepository {
  findByUserId(userId: string): Promise<MasterVaultRecord | undefined>;
  replace(input: ReplaceMasterVaultInput): Promise<MasterVaultRecord | "conflict">;
}
