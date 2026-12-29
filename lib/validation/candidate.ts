import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .transform((val) => val || "")
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid URL starting with http:// or https://" }
  );

const stringArraySchema = z
  .array(z.string().trim().min(1).max(160))
  .max(40)
  .default([]);

export const SKILL_CATEGORIES = [
  "LANGUAGE",
  "FRAMEWORK",
  "DATABASE",
  "CLOUD",
  "TOOL",
  "SOFT",
  "OTHER",
] as const;

export const WORK_MODES = ["REMOTE", "HYBRID", "ONSITE"] as const;
export const EMPLOYMENT_TYPES = [
  "INTERNSHIP",
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
] as const;

export const PersonalInfoSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name is too long."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(25, "Phone number is too long.")
    .optional()
    .default(""),
  location: z
    .string()
    .trim()
    .max(120, "Location is too long.")
    .optional()
    .default(""),
  summary: z
    .string()
    .trim()
    .max(1200, "Summary should be under 1,200 characters.")
    .optional()
    .default(""),
  linkedinUrl: optionalUrlSchema,
  githubUrl: optionalUrlSchema,
  portfolioUrl: optionalUrlSchema,
});

export const EducationItemSchema = z.object({
  id: z.string().optional(),
  university: z.string().trim().min(2, "University or college is required.").max(160),
  degree: z.string().trim().min(2, "Degree is required.").max(120),
  branch: z.string().trim().max(120).optional().default(""),
  graduationYear: z
    .union([z.number().int().min(1970).max(2035), z.null()])
    .optional()
    .default(null),
  cgpa: z.string().trim().max(20).optional().default(""),
  coursework: stringArraySchema,
});

export const EducationStepSchema = z.object({
  educations: z.array(EducationItemSchema).max(10),
});

export const ExperienceItemSchema = z.object({
  id: z.string().optional(),
  company: z.string().trim().min(1, "Company name is required.").max(140),
  title: z.string().trim().min(1, "Job title is required.").max(140),
  location: z.string().trim().max(120).optional().default(""),
  startDate: z.string().trim().min(2, "Start date is required.").max(40),
  endDate: z.string().trim().max(40).optional().default(""),
  isCurrent: z.boolean().default(false),
  responsibilities: stringArraySchema,
  achievements: stringArraySchema,
});

export const ExperienceStepSchema = z.object({
  experiences: z.array(ExperienceItemSchema).max(15),
});

export const ProjectItemSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Project name is required.").max(140),
  description: z
    .string()
    .trim()
    .min(10, "Describe the project in at least 10 characters.")
    .max(1200),
  technologies: stringArraySchema,
  projectUrl: optionalUrlSchema,
  githubUrl: optionalUrlSchema,
  achievements: stringArraySchema,
});

export const ProjectsStepSchema = z.object({
  projects: z.array(ProjectItemSchema).max(15),
});

export const SkillItemSchema = z.object({
  name: z.string().trim().min(1).max(60),
  category: z.enum(SKILL_CATEGORIES),
});

export const SkillsStepSchema = z.object({
  skills: z.array(SkillItemSchema).max(120),
});

export const JobPreferencesSchema = z
  .object({
    targetTitles: z.array(z.string().trim().min(1).max(100)).max(15).default([]),
    preferredLocations: z
      .array(z.string().trim().min(1).max(80))
      .max(15)
      .default([]),
    workModes: z.array(z.enum(WORK_MODES)).default([]),
    employmentTypes: z.array(z.enum(EMPLOYMENT_TYPES)).default([]),
    experienceLevel: z.string().trim().max(60).optional().default(""),
    expectedSalaryMin: z
      .union([z.number().int().min(0).max(100_000_000), z.null()])
      .optional()
      .default(null),
    expectedSalaryMax: z
      .union([z.number().int().min(0).max(100_000_000), z.null()])
      .optional()
      .default(null),
    salaryCurrency: z.string().trim().min(3).max(3).default("INR"),
    preferredCompanies: z
      .array(z.string().trim().min(1).max(100))
      .max(20)
      .default([]),
  })
  .refine(
    (data) =>
      data.expectedSalaryMin === null ||
      data.expectedSalaryMax === null ||
      data.expectedSalaryMax >= data.expectedSalaryMin,
    {
      message: "Maximum salary must be greater than or equal to minimum salary.",
      path: ["expectedSalaryMax"],
    }
  );

export type PersonalInfoInput = z.infer<typeof PersonalInfoSchema>;
export type EducationItemInput = z.infer<typeof EducationItemSchema>;
export type ExperienceItemInput = z.infer<typeof ExperienceItemSchema>;
export type ProjectItemInput = z.infer<typeof ProjectItemSchema>;
export type SkillItemInput = z.infer<typeof SkillItemSchema>;
export type JobPreferencesInput = z.infer<typeof JobPreferencesSchema>;

export interface OnboardingPayload {
  onboardingCompleted: boolean;
  onboardingStep: number;
  completionScore: number;
  missingItems: string[];
  personal: PersonalInfoInput;
  educations: EducationItemInput[];
  experiences: ExperienceItemInput[];
  projects: ProjectItemInput[];
  skills: SkillItemInput[];
  preferences: JobPreferencesInput;
}

export type StepActionResult = {
  ok: true;
  completionScore: number;
  missingItems: string[];
  redirectTo?: string;
}
  | {
    ok: false;
    error: string;
    fieldErrors?: Record<string, string>;
  };
