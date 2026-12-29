import { NextResponse } from "next/server";

import {
  parseJsonBody,
  requireApiSession,
  validationErrorResponse,
} from "@/lib/api/http";
import { ExperienceStepSchema } from "@/lib/validation/candidate";
import { saveExperiences } from "@/modules/candidate/service";

export async function PUT(request: Request) {
  const authResult = await requireApiSession();
  if (!authResult.ok) return authResult.response;

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = ExperienceStepSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return validationErrorResponse(
      parsed.error,
      "Please complete required experience fields."
    );
  }

  try {
    const result = await saveExperiences(
      authResult.session.user.id,
      parsed.data.experiences
    );
    return NextResponse.json({
      ok: true,
      completionScore: result.score,
      missingItems: result.missingItems,
    });
  } catch (err) {
    console.error("[PUT /api/profile/experience]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save experience details." },
      { status: 500 }
    );
  }
}
