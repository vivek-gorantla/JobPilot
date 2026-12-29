import { NextResponse } from "next/server";

import {
  parseJsonBody,
  requireApiSession,
  validationErrorResponse,
} from "@/lib/api/http";
import { EducationStepSchema } from "@/lib/validation/candidate";
import { saveEducations } from "@/modules/candidate/service";

export async function PUT(request: Request) {
  const authResult = await requireApiSession();
  if (!authResult.ok) return authResult.response;

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = EducationStepSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return validationErrorResponse(
      parsed.error,
      "Please complete required education fields."
    );
  }

  try {
    const result = await saveEducations(
      authResult.session.user.id,
      parsed.data.educations
    );
    return NextResponse.json({
      ok: true,
      completionScore: result.score,
      missingItems: result.missingItems,
    });
  } catch (err) {
    console.error("[PUT /api/profile/education]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save education details." },
      { status: 500 }
    );
  }
}
