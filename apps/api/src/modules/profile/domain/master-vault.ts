import type { ProfileSnapshot } from "@truthprint/contracts";
import type { Resume } from "@truthprint/resume-schema";

export type MasterVaultRecord = {
  data: Resume;
  updatedAt: Date;
  userId: string;
  version: number;
};

export function toProfileSnapshot(record: MasterVaultRecord): ProfileSnapshot {
  return {
    data: record.data,
    version: record.version,
    updated_at: record.updatedAt.toISOString()
  };
}

export function formatProfileEtag(version: number): string {
  return `W/"profile-${version}"`;
}

export function parseProfileEtag(value: string | undefined): number | undefined {
  if (value === undefined) {
    return undefined;
  }

  const match = /^W\/"profile-(\d+)"$/.exec(value);
  return match === null ? undefined : Number(match[1]);
}
