import { NextResponse } from "next/server";

import {
  parseJsonBody,
  requireApiSession,
  validationErrorResponse,
} from "@/lib/api/http";
import { PersonalInfoSchema } from "@/lib/validation/candidate";
import {
  getOnboardingData,
  savePersonalInfo,
} from "@/modules/candidate/service";

export async function GET() {
  const authResult = await requireApiSession();
  if (!authResult.ok) return authResult.response;

  try {
    const data = await getOnboardingData(authResult.session.user.id);
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error("[GET /api/profile]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to load profile." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const authResult = await requireApiSession();
  if (!authResult.ok) return authResult.response;

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = PersonalInfoSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return validationErrorResponse(
      parsed.error,
      "Please fix the highlighted fields."
    );
  }

  try {
    const result = await savePersonalInfo(
      authResult.session.user.id,
      parsed.data
    );
    return NextResponse.json({
      ok: true,
      completionScore: result.score,
      missingItems: result.missingItems,
    });
  } catch (err) {
    console.error("[PATCH /api/profile]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save personal details." },
      { status: 500 }
    );
  }
}
