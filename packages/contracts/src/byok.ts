import { z } from "zod";

export const AiProviderSchema = z.enum(["anthropic", "gemini", "groq", "ollama", "openai"]);

/**
 * Runtime-only credentials supplied by the browser for one task. This value
 * must never be persisted, included in logs, or sent through task events.
 */
export const ByokRuntimeConfigSchema = z
  .object({
    provider: AiProviderSchema,
    api_key: z.string().min(1).max(2048).optional(),
    base_url: z.string().url().max(500).optional(),
    model: z.string().min(1).max(160),
    timeout_ms: z.number().int().min(1_000).max(120_000).default(30_000)
  })
  .strict()
  .superRefine((value, context) => {
    if (value.provider !== "ollama" && value.api_key === undefined) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "api_key is required for hosted providers",
        path: ["api_key"]
      });
    }
  });

export const ProviderUsageSchema = z
  .object({
    prompt_tokens: z.number().int().nonnegative(),
    completion_tokens: z.number().int().nonnegative(),
    cached_tokens: z.number().int().nonnegative().optional(),
    observed_at: z.string().datetime({ offset: true })
  })
  .strict();

export type AiProvider = z.infer<typeof AiProviderSchema>;
export type ByokRuntimeConfig = z.infer<typeof ByokRuntimeConfigSchema>;
export type ProviderUsage = z.infer<typeof ProviderUsageSchema>;
