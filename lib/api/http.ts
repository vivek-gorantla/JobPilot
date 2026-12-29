import { NextResponse } from "next/server";
import type { z } from "zod";

import { getServerSession } from "@/lib/auth-session";
import type { Session } from "@/lib/auth";

export function extractZodFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export async function requireApiSession(): Promise<
  | { ok: true; session: Session }
  | { ok: false; response: NextResponse }
> {
  const session = await getServerSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Unauthorized. Please sign in." },
        { status: 401 }
      ),
    };
  }
  return { ok: true, session };
}

export async function parseJsonBody(
  request: Request
): Promise<
  | { ok: true; data: unknown }
  | { ok: false; response: NextResponse }
> {
  try {
    const data: unknown = await request.json();
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      ),
    };
  }
}

export function validationErrorResponse(error: z.ZodError, message: string) {
  return NextResponse.json(
    {
      ok: false,
      error: message,
      fieldErrors: extractZodFieldErrors(error),
    },
    { status: 400 }
  );
}
