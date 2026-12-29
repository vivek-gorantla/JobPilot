import { NextResponse } from "next/server";

import {
  parseJsonBody,
  requireApiSession,
  validationErrorResponse,
} from "@/lib/api/http";
import { SkillsStepSchema } from "@/lib/validation/candidate";
import { saveSkills } from "@/modules/candidate/service";

export async function PUT(request: Request) {
  const authResult = await requireApiSession();
  if (!authResult.ok) return authResult.response;

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = SkillsStepSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return validationErrorResponse(
      parsed.error,
      "Please check your skills entries."
    );
  }

  try {
    const result = await saveSkills(
      authResult.session.user.id,
      parsed.data.skills
    );
    return NextResponse.json({
      ok: true,
      completionScore: result.score,
      missingItems: result.missingItems,
    });
  } catch (err) {
    console.error("[PUT /api/profile/skills]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save skills." },
      { status: 500 }
    );
  }
}
