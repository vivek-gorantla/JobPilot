export interface CompletionInput {
  fullName?: string | null;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  summary?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  portfolioUrl?: string | null;
  educationCount: number;
  experienceCount: number;
  projectCount: number;
  skillCount: number;
  hasPreferences: boolean;
  targetTitleCount: number;
  preferredLocationCount: number;
  workModeCount: number;
  employmentTypeCount: number;
}

export interface CompletionResult {
  score: number;
  missingItems: string[];
}

/**
 * Deterministic weighted profile completion calculator (0-100).
 * Personal (20), Summary (10), Education (15), Experience (20),
 * Projects (15), Skills (10), Preferences (10).
 */
export function calculateProfileCompletion(
  input: CompletionInput
): CompletionResult {
  let score = 0;
  const missingItems: string[] = [];

  // Personal information (20 pts)
  let personalPts = 0;
  if (input.fullName?.trim()) personalPts += 5;
  if (input.email?.trim()) personalPts += 4;
  if (input.phone?.trim()) personalPts += 3;
  if (input.location?.trim()) personalPts += 4;
  if (
    input.linkedinUrl?.trim() ||
    input.githubUrl?.trim() ||
    input.portfolioUrl?.trim()
  ) {
    personalPts += 4;
  } else {
    missingItems.push("Add a LinkedIn, GitHub, or portfolio URL");
  }
  if (!input.phone?.trim() || !input.location?.trim()) {
    missingItems.push("Complete phone and current location");
  }
  score += personalPts;

  // Professional summary (10 pts)
  if (input.summary && input.summary.trim().length >= 30) {
    score += 10;
  } else {
    missingItems.push("Write a concise professional summary");
  }

  // Education (15 pts)
  if (input.educationCount > 0) {
    score += 15;
  } else {
    missingItems.push("Add at least one education entry");
  }

  // Experience (20 pts)
  if (input.experienceCount > 0) {
    score += 20;
  } else {
    missingItems.push("Add work or internship experience (optional for freshers)");
  }

  // Projects (15 pts)
  if (input.projectCount > 0) {
    score += 15;
  } else {
    missingItems.push("Add at least one technical project");
  }

  // Skills (10 pts)
  if (input.skillCount >= 5) {
    score += 10;
  } else if (input.skillCount > 0) {
    score += 5;
    missingItems.push("Add at least 5 relevant skills");
  } else {
    missingItems.push("Add your core technical and soft skills");
  }

  // Job Preferences (10 pts)
  let prefPts = 0;
  if (input.hasPreferences) {
    if (input.targetTitleCount > 0) prefPts += 4;
    if (input.preferredLocationCount > 0 || input.workModeCount > 0) prefPts += 3;
    if (input.employmentTypeCount > 0) prefPts += 3;
  }
  if (prefPts < 10) {
    missingItems.push("Finish your job preferences");
  }
  score += prefPts;

  return {
    score: Math.min(100, Math.max(0, score)),
    missingItems,
  };
}
