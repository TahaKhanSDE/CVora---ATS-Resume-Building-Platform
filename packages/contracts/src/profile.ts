import { ResumeSchema } from "@truthprint/resume-schema";
import { z } from "zod";

/** Profile payload returned by GET and PUT /v1/profile. */
export const ProfileSnapshotSchema = z
  .object({
    data: ResumeSchema,
    version: z.number().int().positive(),
    updated_at: z.string().datetime({ offset: true })
  })
  .strict();

export type ProfileSnapshot = z.infer<typeof ProfileSnapshotSchema>;
