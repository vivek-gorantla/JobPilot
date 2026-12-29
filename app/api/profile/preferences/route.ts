import { NextResponse } from "next/server";
import { z } from "zod";

import {
  parseJsonBody,
  requireApiSession,
  validationErrorResponse,
} from "@/lib/api/http";
import { JobPreferencesSchema } from "@/lib/validation/candidate";
import { saveJobPreferences } from "@/modules/candidate/service";

const PreferencesRequestSchema = JobPreferencesSchema.and(
  z.object({
    markComplete: z.boolean().optional().default(true),
  })
);

export async function PUT(request: Request) {
  const authResult = await requireApiSession();
  if (!authResult.ok) return authResult.response;

  const bodyResult = await parseJsonBody(request);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = PreferencesRequestSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return validationErrorResponse(
      parsed.error,
      "Please check your job preferences."
    );
  }

  const { markComplete, ...preferences } = parsed.data;

  try {
    const result = await saveJobPreferences(
      authResult.session.user.id,
      preferences,
      markComplete
    );
    return NextResponse.json({
      ok: true,
      completionScore: result.score,
      missingItems: result.missingItems,
      redirectTo: markComplete ? "/dashboard" : undefined,
    });
  } catch (err) {
    console.error("[PUT /api/profile/preferences]", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save job preferences." },
      { status: 500 }
    );
  }
}
