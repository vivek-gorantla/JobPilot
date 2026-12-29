import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/layout/auth-shell";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <AuthShell
      monochrome
      artworkSrc="/images/login-illustration.jpg"
      artworkAlt="Candidate celebrating receiving a job offer"
      badge="Welcome back"
      title="Sign in to JobPilot"
      description="Continue where you left off in your career workspace."
      footer={
        <span>
          New to JobPilot?{" "}
          <Link
            href="/signup"
            className="font-semibold text-black underline underline-offset-4 hover:text-neutral-700"
          >
            Create an account
          </Link>
        </span>
      }
    >
      <SignInForm />
    </AuthShell>
  );
}
