import { z } from "zod";

const IdSchema = z.string().uuid();
const YearMonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Expected YYYY-MM");
const UrlSchema = z.string().url().max(300);

export const BulletSchema = z
  .object({
    id: IdSchema,
    text: z.string().min(1).max(300),
    source_refs: z.array(IdSchema).min(1).max(5).optional()
  })
  .strict();

export const LinkSchema = z
  .object({
    label: z.string().min(1).max(40),
    url: UrlSchema
  })
  .strict();

export const BasicsSchema = z
  .object({
    name: z.string().min(1).max(100),
    headline: z.string().max(120).optional(),
    email: z.string().email().max(254).optional(),
    phone: z.string().regex(/^\+?[0-9 ()-]{7,20}$/).optional(),
    location: z
      .object({
        city: z.string().max(80).optional(),
        state: z.string().max(80).optional(),
        country: z.string().max(80).optional()
      })
      .strict()
      .optional(),
    links: z.array(LinkSchema).max(6).optional(),
    summary: z.string().max(600).optional()
  })
  .strict();

export const ExperienceSchema = z
  .object({
    id: IdSchema,
    company: z.string().min(1).max(120),
    title: z.string().min(1).max(120),
    location: z.string().max(120).optional(),
    employment_type: z.enum(["full_time", "part_time", "internship", "contract", "freelance"]).optional(),
    start: YearMonthSchema,
    end: YearMonthSchema.nullable().optional(),
    current: z.boolean().optional(),
    technologies: z.array(z.string().max(60)).max(30).optional(),
    bullets: z.array(BulletSchema).max(8).optional()
  })
  .strict();

export const EducationSchema = z
  .object({
    id: IdSchema,
    institution: z.string().min(1).max(160),
    degree: z.string().max(120).optional(),
    field: z.string().max(120).optional(),
    location: z.string().max(120).optional(),
    start: YearMonthSchema.optional(),
    end: YearMonthSchema.nullable().optional(),
    grade: z
      .object({
        type: z.enum(["cgpa", "gpa", "percentage"]),
        value: z.number().min(0),
        scale: z.number().positive().optional()
      })
      .strict()
      .optional(),
    highlights: z.array(BulletSchema).max(4).optional()
  })
  .strict();

export const ProjectSchema = z
  .object({
    id: IdSchema,
    name: z.string().min(1).max(120),
    description: z.string().max(300).optional(),
    url: UrlSchema.optional(),
    repo_url: UrlSchema.optional(),
    start: YearMonthSchema.optional(),
    end: YearMonthSchema.nullable().optional(),
    technologies: z.array(z.string().max(60)).max(30).optional(),
    bullets: z.array(BulletSchema).max(6).optional()
  })
  .strict();

export const SkillItemSchema = z
  .object({
    id: IdSchema,
    name: z.string().min(1).max(60),
    canonical_id: z.string().max(80).optional(),
    years: z.number().min(0).max(60).optional()
  })
  .strict();

export const SkillGroupSchema = z
  .object({
    id: IdSchema,
    category: z.string().min(1).max(60),
    items: z.array(SkillItemSchema).min(1).max(40)
  })
  .strict();

export const CertificationSchema = z
  .object({
    id: IdSchema,
    name: z.string().min(1).max(160),
    issuer: z.string().max(120).optional(),
    date: YearMonthSchema.optional(),
    url: UrlSchema.optional()
  })
  .strict();

export const AchievementSchema = z
  .object({
    id: IdSchema,
    text: z.string().min(1).max(300)
  })
  .strict();

export const LanguageSchema = z
  .object({
    id: IdSchema,
    name: z.string().min(1).max(60),
    proficiency: z.enum(["basic", "conversational", "professional", "native"]).optional()
  })
  .strict();

export const PrivateResumeFieldsSchema = z
  .object({
    current_ctc_inr: z.number().min(0).optional(),
    expected_ctc_inr: z.number().min(0).optional(),
    notice_period_days: z.number().int().min(0).max(365).optional(),
    date_of_birth: z.string().date().optional(),
    photo_url: UrlSchema.optional(),
    render_opt_in: z
      .array(z.enum(["current_ctc_inr", "expected_ctc_inr", "notice_period_days", "date_of_birth", "photo_url"]))
      .optional()
  })
  .strict();

export const ResumeMetaSchema = z
  .object({
    template_id: z.string().max(60).optional(),
    locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/).optional(),
    derived_from_version_id: IdSchema.optional(),
    job_description_id: IdSchema.optional(),
    generated_by: z
      .object({
        kind: z.enum(["user", "import", "ai_tailor"]),
        prompt_version: z.string().max(40).optional(),
        model: z.string().max(80).optional()
      })
      .strict()
      .optional()
  })
  .strict();

/** Canonical ATS resume shape; files are inputs or outputs, never the source of truth. */
export const ResumeSchema = z
  .object({
    schema_version: z.literal("1.0.0"),
    basics: BasicsSchema,
    experience: z.array(ExperienceSchema).max(20).optional(),
    education: z.array(EducationSchema).max(10).optional(),
    projects: z.array(ProjectSchema).max(30).optional(),
    skills: z.array(SkillGroupSchema).max(20).optional(),
    certifications: z.array(CertificationSchema).max(20).optional(),
    achievements: z.array(AchievementSchema).max(20).optional(),
    languages: z.array(LanguageSchema).max(15).optional(),
    private: PrivateResumeFieldsSchema.optional(),
    meta: ResumeMetaSchema.optional()
  })
  .strict();

export type Resume = z.infer<typeof ResumeSchema>;
export type ResumeBullet = z.infer<typeof BulletSchema>;
