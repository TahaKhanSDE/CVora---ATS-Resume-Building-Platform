import { z } from "zod";

export const TaskTypeSchema = z.enum([
  "parse_resume",
  "parse_jd",
  "score",
  "tailor",
  "render",
  "export",
  "delete_account"
]);

export const TaskStatusSchema = z.enum([
  "queued",
  "running",
  "retrying",
  "succeeded",
  "failed",
  "cancelled"
]);

export const TaskErrorSchema = z
  .object({
    code: z.string().min(1),
    message: z.string().min(1)
  })
  .strict();

/**
 * The API and workers exchange only identifiers and PII-safe metadata here.
 * Resume content and client-provided API keys never belong in a task event.
 */
export const AsyncTaskSchema = z
  .object({
    id: z.string().uuid(),
    type: TaskTypeSchema,
    status: TaskStatusSchema,
    progress: z.number().int().min(0).max(100).default(0),
    result: z.record(z.string(), z.unknown()).nullable().default(null),
    error: TaskErrorSchema.nullable().default(null),
    created_at: z.string().datetime({ offset: true }),
    finished_at: z.string().datetime({ offset: true }).nullable().default(null)
  })
  .strict();

export const TaskEventSchema = z
  .object({
    task_id: z.string().uuid(),
    status: TaskStatusSchema,
    progress: z.number().int().min(0).max(100),
    occurred_at: z.string().datetime({ offset: true }),
    message: z.string().max(280).optional()
  })
  .strict();

export type AsyncTask = z.infer<typeof AsyncTaskSchema>;
export type TaskError = z.infer<typeof TaskErrorSchema>;
export type TaskEvent = z.infer<typeof TaskEventSchema>;
export type TaskStatus = z.infer<typeof TaskStatusSchema>;
export type TaskType = z.infer<typeof TaskTypeSchema>;
