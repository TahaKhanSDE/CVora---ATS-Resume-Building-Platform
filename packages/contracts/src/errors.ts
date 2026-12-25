import { z } from "zod";

export const FieldErrorSchema = z
  .object({
    path: z.string().min(1),
    message: z.string().min(1)
  })
  .strict();

/** RFC 9457 problem details used by every HTTP adapter. */
export const ProblemDetailsSchema = z
  .object({
    type: z.string().min(1),
    title: z.string().min(1),
    status: z.number().int().min(400).max(599),
    detail: z.string().min(1).optional(),
    code: z.string().min(1).optional(),
    errors: z.array(FieldErrorSchema).optional()
  })
  .strict();

export type FieldError = z.infer<typeof FieldErrorSchema>;
export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>;
