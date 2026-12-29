"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Briefcase,
  Check,
  Code2,
  FolderGit2,
  Globe,
  GraduationCap,
  Link2,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Plus,
  Target,
  Trash2,
  User,
} from "lucide-react";
import { toast } from "sonner";

import type {
  EducationItemInput,
  ExperienceItemInput,
  JobPreferencesInput,
  OnboardingPayload,
  PersonalInfoInput,
  ProjectItemInput,
  SKILL_CATEGORIES,
  SkillItemInput,
  StepActionResult,
  WORK_MODES,
  EMPLOYMENT_TYPES,
} from "@/lib/validation/candidate";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { TagInput } from "@/components/onboarding/tag-input";

type SkillCategory = (typeof SKILL_CATEGORIES)[number];
type WorkMode = (typeof WORK_MODES)[number];
type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

const STEPS = [
  {
    id: 1,
    code: "01",
    label: "Personal",
    hint: "Identity & links",
    icon: User,
    title: "Personal information",
    subtitle: "Add your contact details and profiles so employers can reach you easily.",
  },
  {
    id: 2,
    code: "02",
    label: "Education",
    hint: "Degrees & coursework",
    icon: GraduationCap,
    title: "Education background",
    subtitle: "Include your university, degree, graduation year, and key coursework.",
  },
  {
    id: 3,
    code: "03",
    label: "Experience",
    hint: "Internships & roles",
    icon: Briefcase,
    title: "Work experience",
    subtitle: "Add internships or full-time positions. Students and freshers can skip this step.",
  },
  {
    id: 4,
    code: "04",
    label: "Projects",
    hint: "Proof of work",
    icon: FolderGit2,
    title: "Featured projects",
    subtitle: "Showcase the technical projects that best demonstrate your engineering skills.",
  },
  {
    id: 5,
    code: "05",
    label: "Skills",
    hint: "Stack & strengths",
    icon: Code2,
    title: "Technical & soft skills",
    subtitle: "Categorize the tools, languages, and frameworks you actually use.",
  },
  {
    id: 6,
    code: "06",
    label: "Preferences",
    hint: "Roles & locations",
    icon: Target,
    title: "Job preferences",
    subtitle: "Tell JobPilot what kind of roles and environments fit you best.",
  },
];

const SKILL_GROUPS: {
  category: SkillCategory;
  label: string;
  placeholder: string;
  suggestions: string[];
}[] = [
    {
      category: "LANGUAGE",
      label: "Programming languages",
      placeholder: "e.g. TypeScript, Python, Java...",
      suggestions: ["JavaScript", "TypeScript", "Python", "Java", "C++", "Go", "SQL"],
    },
    {
      category: "FRAMEWORK",
      label: "Frameworks & libraries",
      placeholder: "e.g. React, Next.js, Node.js...",
      suggestions: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Spring Boot", "Django"],
    },
    {
      category: "DATABASE",
      label: "Databases",
      placeholder: "e.g. PostgreSQL, MongoDB...",
      suggestions: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Supabase"],
    },
    {
      category: "CLOUD",
      label: "Cloud & DevOps",
      placeholder: "e.g. AWS, Vercel, Docker...",
      suggestions: ["AWS", "Azure", "GCP", "Vercel", "Docker", "Kubernetes", "GitHub Actions"],
    },
    {
      category: "TOOL",
      label: "Tools & workflow",
      placeholder: "e.g. Git, Postman, Figma...",
      suggestions: ["Git", "GitHub", "Postman", "Jira", "Linux", "Figma", "VS Code"],
    },
    {
      category: "SOFT",
      label: "Soft skills",
      placeholder: "e.g. Communication, Problem solving...",
      suggestions: ["Communication", "Problem Solving", "Teamwork", "Ownership", "Leadership"],
    },
  ];

const WORK_MODE_OPTIONS: { value: WorkMode; label: string }[] = [
  { value: "REMOTE", label: "Remote" },
  { value: "HYBRID", label: "Hybrid" },
  { value: "ONSITE", label: "On-site" },
];

const EMPLOYMENT_TYPE_OPTIONS: { value: EmploymentType; label: string }[] = [
  { value: "INTERNSHIP", label: "Internship" },
  { value: "FULL_TIME", label: "Full-time" },
  { value: "PART_TIME", label: "Part-time" },
  { value: "CONTRACT", label: "Contract" },
];

const EXPERIENCE_LEVEL_OPTIONS = [
  "Student / Intern",
  "Fresh Graduate (0 yrs)",
  "Entry Level (0–2 yrs)",
  "Mid Level (2–5 yrs)",
  "Senior (5+ yrs)",
];

function linesToArray(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
}

function arrayToLines(items: string[]): string {
  return items.join("\n");
}

function makeBlankEducation(): EducationItemInput {
  return {
    university: "",
    degree: "",
    branch: "",
    graduationYear: null,
    cgpa: "",
    coursework: [],
  };
}

function makeBlankExperience(): ExperienceItemInput {
  return {
    company: "",
    title: "",
    location: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    responsibilities: [],
    achievements: [],
  };
}

function makeBlankProject(): ProjectItemInput {
  return {
    name: "",
    description: "",
    technologies: [],
    projectUrl: "",
    githubUrl: "",
    achievements: [],
  };
}

const INPUT_CLASS =
  "h-11 rounded-lg bg-white border-neutral-200 text-neutral-950 placeholder:text-neutral-400 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/10";

const LABEL_CLASS = "text-[13px] font-medium text-neutral-900";

function FieldLabel({
  htmlFor,
  children,
  required = false,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <Label htmlFor={htmlFor} className={LABEL_CLASS}>
      <span>{children}</span>
      {required && (
        <span aria-hidden="true" className="text-[#C1121F] font-semibold">
          *
        </span>
      )}
    </Label>
  );
}

function AnimatedStepTitle({ title }: { title: string }) {
  const chars = Array.from(title);
  // Pick 2 distinct non-space letter indices for the blue & scarlet accents
  const validIndices = chars
    .map((ch, idx) => (/[A-Za-z]/.test(ch) ? idx : -1))
    .filter((idx) => idx !== -1);

  const blueIdx = validIndices[Math.min(1, validIndices.length - 1)] ?? -1;
  const redIdx =
    validIndices.length > 3
      ? validIndices[validIndices.length - 2]
      : validIndices[validIndices.length - 1] ?? -1;

  return (
    <h1 className="relative inline-block font-black text-5xl sm:text-6xl tracking-[-0.045em] leading-[1.03] text-black">
      {chars.map((char, idx) => {
        if (char === " ") {
          return (
            <span key={`sp-${idx}`} className="inline-block w-[0.22em]">
              {" "}
            </span>
          );
        }

        const isBlue = idx === blueIdx;
        const isRed = idx === redIdx && idx !== blueIdx;

        if (!isBlue && !isRed) {
          return (
            <span key={`ch-${idx}`} className="inline-block">
              {char}
            </span>
          );
        }

        return (
          <motion.span
            key={`accent-${idx}`}
            initial={{ y: 12, opacity: 0, scale: 0.7 }}
            animate={{
              y: isBlue ? [0, -7, 0] : [0, -9, 0],
              rotate: isBlue ? [0, -6, 4, 0] : [0, 7, -4, 0],
              opacity: 1,
              scale: [1, 1.08, 1],
            }}
            transition={{
              opacity: { duration: 0.25 },
              y: {
                duration: isBlue ? 2.2 : 2.5,
                delay: isBlue ? 0.15 : 0.45,
                repeat: Infinity,
                repeatDelay: 1.4,
                ease: "easeInOut",
              },
              rotate: {
                duration: isBlue ? 2.2 : 2.5,
                delay: isBlue ? 0.15 : 0.45,
                repeat: Infinity,
                repeatDelay: 1.4,
                ease: "easeInOut",
              },
              scale: {
                duration: isBlue ? 2.2 : 2.5,
                delay: isBlue ? 0.15 : 0.45,
                repeat: Infinity,
                repeatDelay: 1.4,
                ease: "easeInOut",
              },
            }}
            whileHover={{ y: -12, scale: 1.18 }}
            className={`relative inline-block cursor-default will-change-transform ${isBlue ? "text-[#669BBC]" : "text-[#C1121F]"
              }`}
          >
            {char}
            {/* Twinkling 4-point star spark above the accented letter */}
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [0.4, 1.25, 0.4],
                rotate: [0, 45, 90],
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                duration: isBlue ? 2.0 : 2.3,
                delay: isBlue ? 0 : 0.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`pointer-events-none absolute ${isBlue
                ? "-top-3 -left-2 text-[#669BBC]"
                : "-top-3.5 -right-2.5 text-[#C1121F]"
                }`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
                <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
              </svg>
            </motion.span>
          </motion.span>
        );
      })}

      {/* Trailing subtle dual-color ember dots */}
      <motion.span
        aria-hidden="true"
        animate={{ scale: [0.6, 1.2, 0.6], opacity: [0.4, 1, 0.4], y: [0, -5, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none ml-2 inline-flex align-top text-[#669BBC]"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
        </svg>
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ scale: [0.5, 1.3, 0.5], opacity: [0.3, 1, 0.3], y: [0, -7, 0] }}
        transition={{ duration: 3.0, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none ml-1 inline-block size-2 rounded-full bg-[#C1121F] align-middle"
      />
    </h1>
  );
}

export function OnboardingWizard({
  initialData,
}: {
  initialData: OnboardingPayload;
}) {
  const router = useRouter();
  const [step, setStep] = React.useState(initialData.onboardingStep || 1);
  const [maxVisited, setMaxVisited] = React.useState(
    Math.max(
      initialData.onboardingStep || 1,
      initialData.onboardingCompleted ? 6 : 1
    )
  );
  const [completionScore, setCompletionScore] = React.useState(
    initialData.completionScore
  );
  const [isPending, startTransition] = React.useTransition();
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {}
  );

  // Hydrated DB states
  const [personal, setPersonal] = React.useState<PersonalInfoInput>(
    initialData.personal
  );
  const [educations, setEducations] = React.useState<EducationItemInput[]>(
    initialData.educations.length > 0
      ? initialData.educations
      : [makeBlankEducation()]
  );
  const [experiences, setExperiences] = React.useState<ExperienceItemInput[]>(
    initialData.experiences
  );
  const [projects, setProjects] = React.useState<ProjectItemInput[]>(
    initialData.projects.length > 0 ? initialData.projects : [makeBlankProject()]
  );
  const [skills, setSkills] = React.useState<SkillItemInput[]>(
    initialData.skills
  );
  const [preferences, setPreferences] = React.useState<JobPreferencesInput>(
    initialData.preferences
  );

  const currentStepMeta = STEPS[step - 1];
  const ringRadius = 18;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (completionScore / 100) * ringCircumference;

  function goToStep(nextStep: number) {
    setError(null);
    setFieldErrors({});
    setStep(nextStep);
    setMaxVisited((prev) => Math.max(prev, nextStep));
  }

  function skillsByCategory(category: SkillCategory): string[] {
    return skills.filter((s) => s.category === category).map((s) => s.name);
  }

  function updateSkillsForCategory(category: SkillCategory, names: string[]) {
    setSkills((prev) => {
      const others = prev.filter((s) => s.category !== category);
      const next = names.map((name) => ({ name, category }));
      return [...others, ...next];
    });
  }

  function toggleWorkMode(mode: WorkMode) {
    setPreferences((prev) => ({
      ...prev,
      workModes: prev.workModes.includes(mode)
        ? prev.workModes.filter((m) => m !== mode)
        : [...prev.workModes, mode],
    }));
  }

  function toggleEmploymentType(type: EmploymentType) {
    setPreferences((prev) => ({
      ...prev,
      employmentTypes: prev.employmentTypes.includes(type)
        ? prev.employmentTypes.filter((t) => t !== type)
        : [...prev.employmentTypes, type],
    }));
  }

  async function submitStep(
    url: string,
    method: "PATCH" | "PUT",
    payload: unknown
  ): Promise<StepActionResult> {
    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as StepActionResult;
      if (!response.ok && data.ok) {
        return { ok: false, error: "Request failed. Please try again." };
      }
      return data;
    } catch {
      return { ok: false, error: "Network error. Please try again." };
    }
  }

  function handleSaveAndNext() {
    setError(null);
    setFieldErrors({});

    startTransition(async () => {
      let result: StepActionResult;

      if (step === 1) {
        result = await submitStep("/api/profile", "PATCH", personal);
      } else if (step === 2) {
        const cleaned = educations.filter(
          (e) => e.university.trim() || e.degree.trim()
        );
        result = await submitStep("/api/profile/education", "PUT", {
          educations: cleaned,
        });
      } else if (step === 3) {
        const cleaned = experiences.filter(
          (e) => e.company.trim() || e.title.trim()
        );
        result = await submitStep("/api/profile/experience", "PUT", {
          experiences: cleaned,
        });
      } else if (step === 4) {
        const cleaned = projects.filter(
          (p) => p.name.trim() || p.description.trim()
        );
        result = await submitStep("/api/profile/projects", "PUT", {
          projects: cleaned,
        });
      } else if (step === 5) {
        result = await submitStep("/api/profile/skills", "PUT", { skills });
      } else {
        result = await submitStep("/api/profile/preferences", "PUT", {
          ...preferences,
          markComplete: true,
        });
      }

      if (!result.ok) {
        setError(result.error);
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        return;
      }

      setCompletionScore(result.completionScore);

      if (step < 6) {
        toast.success(`Step ${step} saved.`);
        goToStep(step + 1);
      } else {
        toast.success("Profile setup complete! Welcome to JobPilot.");
        router.push(result.redirectTo ?? "/dashboard");
        router.refresh();
      }
    });
  }

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden grid lg:grid-cols-[320px_1fr] xl:grid-cols-[350px_1fr] bg-[#FAFAFB] text-neutral-950">
      {/* ================================================================= */}
      {/* LEFT FIXED RAIL — Sleek Jet-Black Vertical Stepper                */}
      {/* ================================================================= */}
      <aside className="relative hidden lg:flex lg:h-screen flex-col justify-between overflow-hidden bg-black px-7 py-8 text-white border-r border-neutral-800">
        <div className="relative z-10 space-y-8">
          {/* Brand */}
          <Link
            href="/dashboard"
            className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#669BBC]"
          >
            <BrandLogo tone="light" showAiSuffix={false} />
          </Link>

          {/* Compact Profile Strength Card */}
          <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="relative flex size-11 shrink-0 items-center justify-center">
              <svg viewBox="0 0 44 44" className="size-full -rotate-90">
                <circle
                  cx="22"
                  cy="22"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="3.5"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={ringRadius}
                  fill="none"
                  stroke="#669BBC"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <span className="absolute text-[10px] font-bold text-white tabular-nums">
                {completionScore}%
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">
                Profile strength
              </p>
              <p className="text-[11px] text-neutral-400">
                {completionScore >= 80
                  ? "Looking great"
                  : completionScore >= 40
                    ? "Keep building"
                    : "Just getting started"}
              </p>
            </div>
          </div>

          {/* Vertical Stepper */}
          <nav aria-label="Onboarding steps" className="relative space-y-1">
            {STEPS.map((s) => {
              const Icon = s.icon;
              const isActive = step === s.id;
              const isDone =
                s.id < step ||
                (initialData.onboardingCompleted && s.id !== step);
              const canJump = s.id <= maxVisited;

              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={!canJump || isPending}
                  onClick={() => canJump && goToStep(s.id)}
                  className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all ${isActive
                    ? "bg-white text-black shadow-sm"
                    : canJump
                      ? "text-white/80 hover:bg-white/[0.06] cursor-pointer"
                      : "text-white/40 cursor-not-allowed"
                    }`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg border text-xs transition-colors ${isActive
                      ? "bg-black border-black text-white"
                      : isDone
                        ? "bg-[#669BBC]/20 border-[#669BBC]/45 text-[#669BBC]"
                        : "bg-white/[0.04] border-white/10 text-white/50"
                      }`}
                  >
                    {isDone && !isActive ? (
                      <Check className="size-3.5" />
                    ) : (
                      <Icon className="size-3.5" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[13px] font-semibold">
                        {s.label}
                      </span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${isActive ? "text-neutral-400" : "text-white/30"
                          }`}
                      >
                        {s.code}
                      </span>
                    </div>
                    <p
                      className={`truncate text-[11px] ${isActive ? "text-neutral-500" : "text-white/45"
                        }`}
                    >
                      {s.hint}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom exit link */}
        <div className="relative z-10 border-t border-white/10 pt-5">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition-colors hover:text-white"
          >
            <LogOut className="size-3.5" />
            Save &amp; exit to dashboard
          </Link>
        </div>
      </aside>

      {/* ================================================================= */}
      {/* RIGHT SCROLLABLE FORM STUDIO — Clean, airy, crisp B&W             */}
      {/* ================================================================= */}
      <div className="flex min-h-screen lg:h-screen lg:overflow-y-auto flex-col bg-[#FAFAFB]">
        {/* Mobile-only compact header & progress */}
        <header className="sticky top-0 z-20 flex lg:hidden flex-col gap-3 border-b border-neutral-200 bg-white/95 px-5 py-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <BrandLogo tone="dark" showAiSuffix={false} />
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-black tabular-nums">
                {completionScore}%
              </span>
              <Link
                href="/dashboard"
                className="text-xs font-medium text-neutral-500 hover:text-black"
              >
                Exit
              </Link>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-neutral-500">
              <span>
                Step {step} of {STEPS.length} · {currentStepMeta.label}
              </span>
            </div>
            <Progress
              value={(step / STEPS.length) * 100}
              className="h-1.5 bg-neutral-100 border-0"
              indicatorClassName="bg-black"
            />
          </div>
        </header>

        {/* Form Body */}
        <main className="flex-1 px-5 py-8 sm:px-10 lg:px-16 lg:py-12">
          <div className="mx-auto w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                {/* Section Header */}
                <div className="flex flex-col items-start gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    <span className="size-1.5 rounded-full bg-[#C1121F]" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                      Step {currentStepMeta.code} of 06
                    </span>
                  </div>

                  <AnimatedStepTitle title={currentStepMeta.title} />

                  <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                    {currentStepMeta.subtitle}
                  </p>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* STEP 1: PERSONAL INFORMATION */}
                {step === 1 && (
                  <div className="space-y-7">
                    {/* Group: Contact details */}
                    <section className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                        <h2 className="text-xl font-black tracking-[-0.025em] text-black">
                          Basic details
                        </h2>
                        <span className="text-[11px] text-neutral-400">
                          Required fields marked *
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="fullName" required>
                            Full name
                          </FieldLabel>
                          <div className="relative">
                            <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="fullName"
                              value={personal.fullName}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  fullName: e.target.value,
                                }))
                              }
                              placeholder="Aarav Sharma"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                          {fieldErrors.fullName && (
                            <p className="text-xs text-[#C1121F]">
                              {fieldErrors.fullName}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="email" required>
                            Email address
                          </FieldLabel>
                          <div className="relative">
                            <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="email"
                              type="email"
                              value={personal.email}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  email: e.target.value,
                                }))
                              }
                              placeholder="you@example.com"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                          {fieldErrors.email && (
                            <p className="text-xs text-[#C1121F]">
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                          <div className="relative">
                            <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="phone"
                              value={personal.phone}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  phone: e.target.value,
                                }))
                              }
                              placeholder="+91 98765 43210"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="location">
                            Current location
                          </FieldLabel>
                          <div className="relative">
                            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="location"
                              value={personal.location}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  location: e.target.value,
                                }))
                              }
                              placeholder="Bengaluru, India"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Group: About you */}
                    <section className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                        <h2 className="text-xl font-black tracking-[-0.025em] text-black">
                          Professional summary
                        </h2>
                        <span className="text-[11px] text-neutral-400 tabular-nums">
                          {personal.summary.length} / 1200
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <FieldLabel htmlFor="summary">
                          Introduce yourself in 2–3 sentences
                        </FieldLabel>
                        <Textarea
                          id="summary"
                          rows={4}
                          value={personal.summary}
                          onChange={(e) =>
                            setPersonal((p) => ({
                              ...p,
                              summary: e.target.value,
                            }))
                          }
                          placeholder="Final-year Computer Science student focused on TypeScript, Next.js, and backend APIs. Passionate about building reliable full-stack products..."
                          className="rounded-lg bg-white border-neutral-200 text-neutral-950 placeholder:text-neutral-400 focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/10"
                        />
                      </div>
                    </section>

                    {/* Group: Social / portfolio links */}
                    <section className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4">
                      <div className="border-b border-neutral-100 pb-3">
                        <h2 className="text-xl font-black tracking-[-0.025em] text-black">
                          Online profiles
                        </h2>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          Optional links included in tailored resumes and
                          applications.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="linkedinUrl">LinkedIn</FieldLabel>
                          <div className="relative">
                            <Link2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="linkedinUrl"
                              value={personal.linkedinUrl}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  linkedinUrl: e.target.value,
                                }))
                              }
                              placeholder="https://linkedin.com/in/your-profile"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                          {fieldErrors.linkedinUrl && (
                            <p className="text-xs text-[#C1121F]">
                              {fieldErrors.linkedinUrl}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="githubUrl">GitHub</FieldLabel>
                          <div className="relative">
                            <Code2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="githubUrl"
                              value={personal.githubUrl}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  githubUrl: e.target.value,
                                }))
                              }
                              placeholder="https://github.com/your-username"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                          {fieldErrors.githubUrl && (
                            <p className="text-xs text-[#C1121F]">
                              {fieldErrors.githubUrl}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="portfolioUrl">
                            Portfolio
                          </FieldLabel>
                          <div className="relative">
                            <Globe className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
                            <Input
                              id="portfolioUrl"
                              value={personal.portfolioUrl}
                              onChange={(e) =>
                                setPersonal((p) => ({
                                  ...p,
                                  portfolioUrl: e.target.value,
                                }))
                              }
                              placeholder="https://yourportfolio.dev"
                              className={`${INPUT_CLASS} pl-10`}
                            />
                          </div>
                          {fieldErrors.portfolioUrl && (
                            <p className="text-xs text-[#C1121F]">
                              {fieldErrors.portfolioUrl}
                            </p>
                          )}
                        </div>
                      </div>
                    </section>
                  </div>
                )}

                {/* STEP 2: EDUCATION */}
                {step === 2 && (
                  <div className="space-y-4">
                    {educations.map((edu, idx) => (
                      <section
                        key={idx}
                        className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                          <span className="text-xl font-black tracking-[-0.025em] text-black">
                            Education #{idx + 1}
                          </span>
                          {educations.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setEducations((prev) =>
                                  prev.filter((_, i) => i !== idx)
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-[#C1121F] cursor-pointer"
                            >
                              <Trash2 className="size-3.5" />
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5 sm:col-span-2">
                            <FieldLabel required>
                              University / College
                            </FieldLabel>
                            <Input
                              value={edu.university}
                              onChange={(e) =>
                                setEducations((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, university: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="e.g. IIT Bombay, VIT Vellore, NIT Trichy"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <FieldLabel required>Degree</FieldLabel>
                            <Input
                              value={edu.degree}
                              onChange={(e) =>
                                setEducations((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, degree: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="B.Tech / B.E. / MCA"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <FieldLabel>Branch / Major</FieldLabel>
                            <Input
                              value={edu.branch}
                              onChange={(e) =>
                                setEducations((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, branch: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="Computer Science & Engineering"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <FieldLabel>Graduation year</FieldLabel>
                            <Input
                              type="number"
                              value={edu.graduationYear ?? ""}
                              onChange={(e) =>
                                setEducations((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? {
                                        ...item,
                                        graduationYear: e.target.value
                                          ? Number(e.target.value)
                                          : null,
                                      }
                                      : item
                                  )
                                )
                              }
                              placeholder="2026"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <FieldLabel>CGPA / Percentage</FieldLabel>
                            <Input
                              value={edu.cgpa}
                              onChange={(e) =>
                                setEducations((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, cgpa: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="8.6 / 10"
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5 pt-1">
                          <FieldLabel>Relevant coursework</FieldLabel>
                          <TagInput
                            values={edu.coursework}
                            onChange={(next) =>
                              setEducations((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, coursework: next }
                                    : item
                                )
                              )
                            }
                            placeholder="Add course & press Enter..."
                            maxSuggestions={16}
                            suggestions={[
                              "DSA",
                              "Operating Systems",
                              "DBMS",
                              "Computer Networks",
                              "OOP",
                              "System Design",
                              "Software Engineering",
                              "Web Development",
                              "Machine Learning",
                              "Artificial Intelligence",
                              "Cloud Computing",
                              "Distributed Systems",
                              "Discrete Mathematics",
                              "Compiler Design",
                              "Cybersecurity",
                              "Data Science",
                            ]}
                          />
                        </div>
                      </section>
                    ))}

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        setEducations((prev) => [...prev, makeBlankEducation()])
                      }
                      className="h-11 w-full rounded-xl border-dashed border-neutral-300 bg-white hover:bg-neutral-50"
                    >
                      <Plus className="size-4" />
                      Add another education entry
                    </Button>
                  </div>
                )}

                {/* STEP 3: EXPERIENCE */}
                {step === 3 && (
                  <div className="space-y-4">
                    {experiences.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center space-y-4">
                        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-600">
                          <Briefcase className="size-5" />
                        </span>
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-neutral-950">
                            No work experience added yet
                          </p>
                          <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
                            Add internships or roles if you have them. Students
                            and freshers can skip straight to Projects.
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setExperiences([makeBlankExperience()])}
                          className="rounded-lg bg-white"
                        >
                          <Plus className="size-4" />
                          Add experience
                        </Button>
                      </div>
                    ) : (
                      <>
                        {experiences.map((exp, idx) => (
                          <section
                            key={idx}
                            className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4"
                          >
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                              <span className="text-xl font-black tracking-[-0.025em] text-black">
                                Experience #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setExperiences((prev) =>
                                    prev.filter((_, i) => i !== idx)
                                  )
                                }
                                className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-[#C1121F] cursor-pointer"
                              >
                                <Trash2 className="size-3.5" />
                                Remove
                              </button>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                              <div className="space-y-1.5">
                                <FieldLabel required>Company</FieldLabel>
                                <Input
                                  value={exp.company}
                                  onChange={(e) =>
                                    setExperiences((prev) =>
                                      prev.map((item, i) =>
                                        i === idx
                                          ? { ...item, company: e.target.value }
                                          : item
                                      )
                                    )
                                  }
                                  placeholder="Company name"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <FieldLabel required>Job title</FieldLabel>
                                <Input
                                  value={exp.title}
                                  onChange={(e) =>
                                    setExperiences((prev) =>
                                      prev.map((item, i) =>
                                        i === idx
                                          ? { ...item, title: e.target.value }
                                          : item
                                      )
                                    )
                                  }
                                  placeholder="Software Engineer Intern"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <FieldLabel required>Start date</FieldLabel>
                                <Input
                                  value={exp.startDate}
                                  onChange={(e) =>
                                    setExperiences((prev) =>
                                      prev.map((item, i) =>
                                        i === idx
                                          ? { ...item, startDate: e.target.value }
                                          : item
                                      )
                                    )
                                  }
                                  placeholder="May 2025"
                                  className={INPUT_CLASS}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <FieldLabel>End date</FieldLabel>
                                <Input
                                  value={exp.endDate}
                                  disabled={exp.isCurrent}
                                  onChange={(e) =>
                                    setExperiences((prev) =>
                                      prev.map((item, i) =>
                                        i === idx
                                          ? { ...item, endDate: e.target.value }
                                          : item
                                      )
                                    )
                                  }
                                  placeholder={
                                    exp.isCurrent ? "Present" : "Aug 2025"
                                  }
                                  className={INPUT_CLASS}
                                />
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Checkbox
                                id={`exp-current-${idx}`}
                                checked={exp.isCurrent}
                                onCheckedChange={(checked) =>
                                  setExperiences((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? {
                                          ...item,
                                          isCurrent: checked === true,
                                          endDate:
                                            checked === true
                                              ? ""
                                              : item.endDate,
                                        }
                                        : item
                                    )
                                  )
                                }
                                className="border-neutral-300 data-[state=checked]:bg-black data-[state=checked]:border-black"
                              />
                              <Label
                                htmlFor={`exp-current-${idx}`}
                                className="text-xs font-normal text-neutral-600 cursor-pointer"
                              >
                                I currently work here
                              </Label>
                            </div>

                            <div className="space-y-1.5">
                              <FieldLabel>
                                Responsibilities (one per line)
                              </FieldLabel>
                              <Textarea
                                rows={3}
                                value={arrayToLines(exp.responsibilities)}
                                onChange={(e) =>
                                  setExperiences((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? {
                                          ...item,
                                          responsibilities: linesToArray(
                                            e.target.value
                                          ),
                                        }
                                        : item
                                    )
                                  )
                                }
                                placeholder={
                                  "Built REST APIs using Node.js and PostgreSQL\nCollaborated with frontend engineers on feature launches"
                                }
                                className="rounded-lg bg-white border-neutral-200 focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/10"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <FieldLabel>
                                Key achievements (one per line)
                              </FieldLabel>
                              <Textarea
                                rows={2}
                                value={arrayToLines(exp.achievements)}
                                onChange={(e) =>
                                  setExperiences((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? {
                                          ...item,
                                          achievements: linesToArray(
                                            e.target.value
                                          ),
                                        }
                                        : item
                                    )
                                  )
                                }
                                placeholder="Reduced API response latency by optimizing SQL queries"
                                className="rounded-lg bg-white border-neutral-200 focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/10"
                              />
                            </div>
                          </section>
                        ))}

                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            setExperiences((prev) => [
                              ...prev,
                              makeBlankExperience(),
                            ])
                          }
                          className="h-11 w-full rounded-xl border-dashed border-neutral-300 bg-white hover:bg-neutral-50"
                        >
                          <Plus className="size-4" />
                          Add another experience
                        </Button>
                      </>
                    )}
                  </div>
                )}

                {/* STEP 4: PROJECTS */}
                {step === 4 && (
                  <div className="space-y-4">
                    {projects.map((proj, idx) => (
                      <section
                        key={idx}
                        className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                          <span className="text-xl font-black tracking-[-0.025em] text-black">
                            Project #{idx + 1}
                          </span>
                          {projects.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setProjects((prev) =>
                                  prev.filter((_, i) => i !== idx)
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-[#C1121F] cursor-pointer"
                            >
                              <Trash2 className="size-3.5" />
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel required>Project name</FieldLabel>
                          <Input
                            value={proj.name}
                            onChange={(e) =>
                              setProjects((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, name: e.target.value }
                                    : item
                                )
                              )
                            }
                            placeholder="e.g. Campus Event Tracker"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel required>Description</FieldLabel>
                          <Textarea
                            rows={3}
                            value={proj.description}
                            onChange={(e) =>
                              setProjects((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, description: e.target.value }
                                    : item
                                )
                              )
                            }
                            placeholder="What problem did it solve, what did you build, and how does it work?"
                            className="rounded-lg bg-white border-neutral-200 focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/10"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel>Technologies used</FieldLabel>
                          <TagInput
                            values={proj.technologies}
                            onChange={(next) =>
                              setProjects((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, technologies: next }
                                    : item
                                )
                              )
                            }
                            placeholder="Add tech & press Enter..."
                            suggestions={[
                              "Next.js",
                              "TypeScript",
                              "PostgreSQL",
                              "Prisma",
                              "Tailwind CSS",
                              "Docker",
                            ]}
                          />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <FieldLabel>Live URL</FieldLabel>
                            <Input
                              value={proj.projectUrl}
                              onChange={(e) =>
                                setProjects((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, projectUrl: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="https://myproject.vercel.app"
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <FieldLabel>GitHub URL</FieldLabel>
                            <Input
                              value={proj.githubUrl}
                              onChange={(e) =>
                                setProjects((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, githubUrl: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="https://github.com/user/repo"
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>
                      </section>
                    ))}

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        setProjects((prev) => [...prev, makeBlankProject()])
                      }
                      className="h-11 w-full rounded-xl border-dashed border-neutral-300 bg-white hover:bg-neutral-50"
                    >
                      <Plus className="size-4" />
                      Add another project
                    </Button>
                  </div>
                )}

                {/* STEP 5: SKILLS */}
                {step === 5 && (
                  <div className="space-y-4">
                    {SKILL_GROUPS.map((group) => (
                      <section
                        key={group.category}
                        className="rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-3"
                      >
                        <FieldLabel>{group.label}</FieldLabel>
                        <TagInput
                          values={skillsByCategory(group.category)}
                          onChange={(next) =>
                            updateSkillsForCategory(group.category, next)
                          }
                          placeholder={group.placeholder}
                          suggestions={group.suggestions}
                        />
                      </section>
                    ))}
                  </div>
                )}

                {/* STEP 6: JOB PREFERENCES */}
                {step === 6 && (
                  <div className="space-y-5">
                    <section className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-5">
                      <div className="space-y-1.5">
                        <FieldLabel>Target job titles</FieldLabel>
                        <TagInput
                          values={preferences.targetTitles}
                          onChange={(next) =>
                            setPreferences((p) => ({ ...p, targetTitles: next }))
                          }
                          placeholder="e.g. Software Engineer Intern..."
                          suggestions={[
                            "Software Engineer Intern",
                            "Frontend Developer",
                            "Backend Engineer",
                            "Full-Stack Developer",
                            "SDE I",
                          ]}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <FieldLabel>Preferred locations</FieldLabel>
                        <TagInput
                          values={preferences.preferredLocations}
                          onChange={(next) =>
                            setPreferences((p) => ({
                              ...p,
                              preferredLocations: next,
                            }))
                          }
                          placeholder="e.g. Bengaluru, Remote..."
                          suggestions={[
                            "Bengaluru",
                            "Hyderabad",
                            "Pune",
                            "Mumbai",
                            "Delhi NCR",
                            "Remote",
                          ]}
                        />
                      </div>
                    </section>

                    <section className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <FieldLabel>Work mode</FieldLabel>
                          <div className="flex flex-wrap gap-2">
                            {WORK_MODE_OPTIONS.map((opt) => {
                              const active = preferences.workModes.includes(
                                opt.value
                              );
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => toggleWorkMode(opt.value)}
                                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${active
                                    ? "border-[#003049] bg-[#003049] text-white"
                                    : "border-neutral-200 bg-white text-neutral-700 hover:border-black"
                                    }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <FieldLabel>Employment type</FieldLabel>
                          <div className="flex flex-wrap gap-2">
                            {EMPLOYMENT_TYPE_OPTIONS.map((opt) => {
                              const active =
                                preferences.employmentTypes.includes(opt.value);
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() =>
                                    toggleEmploymentType(opt.value)
                                  }
                                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${active
                                    ? "border-black bg-black text-white"
                                    : "border-neutral-200 bg-white text-neutral-700 hover:border-black"
                                    }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3 pt-1">
                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="expLevel">
                            Experience level
                          </FieldLabel>
                          <select
                            id="expLevel"
                            value={preferences.experienceLevel}
                            onChange={(e) =>
                              setPreferences((p) => ({
                                ...p,
                                experienceLevel: e.target.value,
                              }))
                            }
                            className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-950 focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10"
                          >
                            <option value="">Select level...</option>
                            {EXPERIENCE_LEVEL_OPTIONS.map((lvl) => (
                              <option key={lvl} value={lvl}>
                                {lvl}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="salaryMin">
                            Min salary (INR/yr)
                          </FieldLabel>
                          <Input
                            id="salaryMin"
                            type="number"
                            value={preferences.expectedSalaryMin ?? ""}
                            onChange={(e) =>
                              setPreferences((p) => ({
                                ...p,
                                expectedSalaryMin: e.target.value
                                  ? Number(e.target.value)
                                  : null,
                              }))
                            }
                            placeholder="600000"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <FieldLabel htmlFor="salaryMax">
                            Max salary (INR/yr)
                          </FieldLabel>
                          <Input
                            id="salaryMax"
                            type="number"
                            value={preferences.expectedSalaryMax ?? ""}
                            onChange={(e) =>
                              setPreferences((p) => ({
                                ...p,
                                expectedSalaryMax: e.target.value
                                  ? Number(e.target.value)
                                  : null,
                              }))
                            }
                            placeholder="1200000"
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>
                      {fieldErrors.expectedSalaryMax && (
                        <p className="text-xs text-[#C1121F]">
                          {fieldErrors.expectedSalaryMax}
                        </p>
                      )}

                      <div className="space-y-1.5">
                        <FieldLabel>
                          Preferred companies (optional)
                        </FieldLabel>
                        <TagInput
                          values={preferences.preferredCompanies}
                          onChange={(next) =>
                            setPreferences((p) => ({
                              ...p,
                              preferredCompanies: next,
                            }))
                          }
                          placeholder="e.g. Stripe, Razorpay, Atlassian..."
                        />
                      </div>
                    </section>
                  </div>
                )}

                {/* Sticky-feeling clean action footer */}
                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 border-t border-neutral-200 pt-6">
                  {step > 1 ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => goToStep(step - 1)}
                      disabled={isPending}
                      className="rounded-lg bg-white border-neutral-200 hover:bg-neutral-100"
                    >
                      <ArrowLeft className="size-4" />
                      Back
                    </Button>
                  ) : (
                    <span className="text-xs text-neutral-500">
                      Saved securely — edit anytime from your profile.
                    </span>
                  )}

                  <Button
                    type="button"
                    size="lg"
                    disabled={isPending}
                    onClick={handleSaveAndNext}
                    className="h-11 rounded-lg bg-black text-white hover:bg-[#003049] px-7 shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Saving...
                      </>
                    ) : step < 6 ? (
                      <>
                        Save &amp; continue
                        <ArrowRight className="size-4" />
                      </>
                    ) : (
                      <>
                        Complete setup
                        <Check className="size-4" />
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
