import { prisma } from "@/lib/db/prisma";
import { calculateProfileCompletion } from "@/modules/candidate/completion";
import type {
  EducationItemInput,
  ExperienceItemInput,
  JobPreferencesInput,
  OnboardingPayload,
  PersonalInfoInput,
  ProjectItemInput,
  SkillItemInput,
  WORK_MODES,
  EMPLOYMENT_TYPES,
} from "@/lib/validation/candidate";

type AllowedWorkMode = (typeof WORK_MODES)[number];
type AllowedEmploymentType = (typeof EMPLOYMENT_TYPES)[number];

async function ensureProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, email: true, onboardingCompleted: true, onboardingStep: true },
  });

  if (!user) {
    throw new Error("User account not found.");
  }

  const profile = await prisma.candidateProfile.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
      fullName: user.name ?? "",
      email: user.email,
      completionScore: 0,
    },
  });

  return { user, profile };
}

async function recalculateAndPersistCompletion(userId: string, profileId: string) {
  const profile = await prisma.candidateProfile.findUnique({
    where: { id: profileId },
    include: {
      _count: {
        select: {
          educations: true,
          experiences: true,
          projects: true,
          skills: true,
        },
      },
      preference: true,
    },
  });

  if (!profile) {
    return { score: 0, missingItems: ["Create your candidate profile"] };
  }

  const result = calculateProfileCompletion({
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    summary: profile.summary,
    linkedinUrl: profile.linkedinUrl,
    githubUrl: profile.githubUrl,
    portfolioUrl: profile.portfolioUrl,
    educationCount: profile._count.educations,
    experienceCount: profile._count.experiences,
    projectCount: profile._count.projects,
    skillCount: profile._count.skills,
    hasPreferences: Boolean(profile.preference),
    targetTitleCount: profile.preference?.targetTitles.length ?? 0,
    preferredLocationCount: profile.preference?.preferredLocations.length ?? 0,
    workModeCount: profile.preference?.workModes.length ?? 0,
    employmentTypeCount: profile.preference?.employmentTypes.length ?? 0,
  });

  await prisma.candidateProfile.update({
    where: { id: profileId },
    data: { completionScore: result.score },
  });

  return result;
}

export async function getOnboardingData(userId: string): Promise<OnboardingPayload> {
  const { user } = await ensureProfile(userId);

  const profile = await prisma.candidateProfile.findUniqueOrThrow({
    where: { userId },
    include: {
      educations: { orderBy: { sortOrder: "asc" } },
      experiences: { orderBy: { sortOrder: "asc" } },
      projects: { orderBy: { sortOrder: "asc" } },
      skills: { orderBy: [{ category: "asc" }, { name: "asc" }] },
      preference: true,
    },
  });

  const completion = calculateProfileCompletion({
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    summary: profile.summary,
    linkedinUrl: profile.linkedinUrl,
    githubUrl: profile.githubUrl,
    portfolioUrl: profile.portfolioUrl,
    educationCount: profile.educations.length,
    experienceCount: profile.experiences.length,
    projectCount: profile.projects.length,
    skillCount: profile.skills.length,
    hasPreferences: Boolean(profile.preference),
    targetTitleCount: profile.preference?.targetTitles.length ?? 0,
    preferredLocationCount: profile.preference?.preferredLocations.length ?? 0,
    workModeCount: profile.preference?.workModes.length ?? 0,
    employmentTypeCount: profile.preference?.employmentTypes.length ?? 0,
  });

  const workModes = (profile.preference?.workModes ?? []).filter(
    (m): m is AllowedWorkMode => m === "REMOTE" || m === "HYBRID" || m === "ONSITE"
  );

  const employmentTypes = (profile.preference?.employmentTypes ?? []).filter(
    (t): t is AllowedEmploymentType =>
      t === "INTERNSHIP" ||
      t === "FULL_TIME" ||
      t === "PART_TIME" ||
      t === "CONTRACT"
  );

  return {
    onboardingCompleted: user.onboardingCompleted,
    onboardingStep: Math.min(6, Math.max(1, user.onboardingStep || 1)),
    completionScore: completion.score,
    missingItems: completion.missingItems,
    personal: {
      fullName: profile.fullName || user.name || "",
      email: profile.email || user.email,
      phone: profile.phone ?? "",
      location: profile.location ?? "",
      summary: profile.summary ?? "",
      linkedinUrl: profile.linkedinUrl ?? "",
      githubUrl: profile.githubUrl ?? "",
      portfolioUrl: profile.portfolioUrl ?? "",
    },
    educations: profile.educations.map((e) => ({
      id: e.id,
      university: e.university,
      degree: e.degree,
      branch: e.branch ?? "",
      graduationYear: e.graduationYear,
      cgpa: e.cgpa ?? "",
      coursework: e.coursework,
    })),
    experiences: profile.experiences.map((exp) => ({
      id: exp.id,
      company: exp.company,
      title: exp.title,
      location: exp.location ?? "",
      startDate: exp.startDate,
      endDate: exp.endDate ?? "",
      isCurrent: exp.isCurrent,
      responsibilities: exp.responsibilities,
      achievements: exp.achievements,
    })),
    projects: profile.projects.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      technologies: p.technologies,
      projectUrl: p.projectUrl ?? "",
      githubUrl: p.githubUrl ?? "",
      achievements: p.achievements,
    })),
    skills: profile.skills.map((s) => ({
      name: s.name,
      category: s.category,
    })),
    preferences: {
      targetTitles: profile.preference?.targetTitles ?? [],
      preferredLocations: profile.preference?.preferredLocations ?? [],
      workModes,
      employmentTypes,
      experienceLevel: profile.preference?.experienceLevel ?? "",
      expectedSalaryMin: profile.preference?.expectedSalaryMin ?? null,
      expectedSalaryMax: profile.preference?.expectedSalaryMax ?? null,
      salaryCurrency: profile.preference?.salaryCurrency ?? "INR",
      preferredCompanies: profile.preference?.preferredCompanies ?? [],
    },
  };
}

export async function savePersonalInfo(userId: string, input: PersonalInfoInput) {
  const { profile } = await ensureProfile(userId);

  await prisma.$transaction([
    prisma.candidateProfile.update({
      where: { id: profile.id },
      data: {
        fullName: input.fullName,
        email: input.email,
        phone: input.phone || null,
        location: input.location || null,
        summary: input.summary || null,
        linkedinUrl: input.linkedinUrl || null,
        githubUrl: input.githubUrl || null,
        portfolioUrl: input.portfolioUrl || null,
      },
    }),
    prisma.user.update({
      where: { id: userId },
      data: {
        name: input.fullName,
        onboardingStep: 2,
      },
    }),
  ]);

  return recalculateAndPersistCompletion(userId, profile.id);
}

export async function saveEducations(userId: string, items: EducationItemInput[]) {
  const { profile } = await ensureProfile(userId);

  await prisma.$transaction(async (tx) => {
    await tx.education.deleteMany({ where: { profileId: profile.id } });
    if (items.length > 0) {
      await tx.education.createMany({
        data: items.map((item, idx) => ({
          profileId: profile.id,
          university: item.university,
          degree: item.degree,
          branch: item.branch || null,
          graduationYear: item.graduationYear ?? null,
          cgpa: item.cgpa || null,
          coursework: item.coursework,
          sortOrder: idx,
        })),
      });
    }
    await tx.user.update({
      where: { id: userId },
      data: { onboardingStep: 3 },
    });
  });

  return recalculateAndPersistCompletion(userId, profile.id);
}

export async function saveExperiences(
  userId: string,
  items: ExperienceItemInput[]
) {
  const { profile } = await ensureProfile(userId);

  await prisma.$transaction(async (tx) => {
    await tx.experience.deleteMany({ where: { profileId: profile.id } });
    if (items.length > 0) {
      await tx.experience.createMany({
        data: items.map((item, idx) => ({
          profileId: profile.id,
          company: item.company,
          title: item.title,
          location: item.location || null,
          startDate: item.startDate,
          endDate: item.isCurrent ? null : item.endDate || null,
          isCurrent: item.isCurrent,
          responsibilities: item.responsibilities,
          achievements: item.achievements,
          sortOrder: idx,
        })),
      });
    }
    await tx.user.update({
      where: { id: userId },
      data: { onboardingStep: 4 },
    });
  });

  return recalculateAndPersistCompletion(userId, profile.id);
}

export async function saveProjects(userId: string, items: ProjectItemInput[]) {
  const { profile } = await ensureProfile(userId);

  await prisma.$transaction(async (tx) => {
    await tx.project.deleteMany({ where: { profileId: profile.id } });
    if (items.length > 0) {
      await tx.project.createMany({
        data: items.map((item, idx) => ({
          profileId: profile.id,
          name: item.name,
          description: item.description,
          technologies: item.technologies,
          projectUrl: item.projectUrl || null,
          githubUrl: item.githubUrl || null,
          achievements: item.achievements,
          sortOrder: idx,
        })),
      });
    }
    await tx.user.update({
      where: { id: userId },
      data: { onboardingStep: 5 },
    });
  });

  return recalculateAndPersistCompletion(userId, profile.id);
}

export async function saveSkills(userId: string, items: SkillItemInput[]) {
  const { profile } = await ensureProfile(userId);

  // Deduplicate case-insensitively to satisfy unique [profileId, name]
  const seen = new Set<string>();
  const deduped: SkillItemInput[] = [];
  for (const item of items) {
    const key = item.name.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    deduped.push({ name: item.name.trim(), category: item.category });
  }

  await prisma.$transaction(async (tx) => {
    await tx.skill.deleteMany({ where: { profileId: profile.id } });
    if (deduped.length > 0) {
      await tx.skill.createMany({
        data: deduped.map((item) => ({
          profileId: profile.id,
          name: item.name,
          category: item.category,
        })),
      });
    }
    await tx.user.update({
      where: { id: userId },
      data: { onboardingStep: 6 },
    });
  });

  return recalculateAndPersistCompletion(userId, profile.id);
}

export async function saveJobPreferences(
  userId: string,
  input: JobPreferencesInput,
  markComplete = false
) {
  const { profile } = await ensureProfile(userId);

  await prisma.$transaction(async (tx) => {
    await tx.jobPreference.upsert({
      where: { profileId: profile.id },
      update: {
        targetTitles: input.targetTitles,
        preferredLocations: input.preferredLocations,
        workModes: input.workModes,
        employmentTypes: input.employmentTypes,
        experienceLevel: input.experienceLevel || null,
        expectedSalaryMin: input.expectedSalaryMin ?? null,
        expectedSalaryMax: input.expectedSalaryMax ?? null,
        salaryCurrency: input.salaryCurrency,
        preferredCompanies: input.preferredCompanies,
      },
      create: {
        profileId: profile.id,
        targetTitles: input.targetTitles,
        preferredLocations: input.preferredLocations,
        workModes: input.workModes,
        employmentTypes: input.employmentTypes,
        experienceLevel: input.experienceLevel || null,
        expectedSalaryMin: input.expectedSalaryMin ?? null,
        expectedSalaryMax: input.expectedSalaryMax ?? null,
        salaryCurrency: input.salaryCurrency,
        preferredCompanies: input.preferredCompanies,
      },
    });

    await tx.user.update({
      where: { id: userId },
      data: markComplete
        ? { onboardingCompleted: true, onboardingStep: 6 }
        : { onboardingStep: 6 },
    });
  });

  return recalculateAndPersistCompletion(userId, profile.id);
}
