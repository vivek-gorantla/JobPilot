import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/layout/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function SignupPage() {
  return (
    <AuthShell
      monochrome
      artworkSrc="/images/signup-illustration.jpg"
      artworkAlt="Candidate browsing software engineering jobs with a resume"
      badge="Free to start"
      title="Start your journey"
      description="Create your JobPilot account to build your verified profile."
      footer={
        <span>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-black underline underline-offset-4 hover:text-neutral-700"
          >
            Sign in
          </Link>
        </span>
      }
    >
      <SignUpForm />
    </AuthShell>
  );
}
