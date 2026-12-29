import * as React from "react";
import Link from "next/link";
import { ShieldCheck, FileSearch, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/brand-logo";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

const VALUE_POINTS = [
  {
    icon: FileSearch,
    title: "Evidence-backed resume parsing",
    description:
      "Extract and review structured profile data from PDF or DOCX resumes without invented details.",
  },
  {
    icon: Sparkles,
    title: "Transparent job match scoring",
    description:
      "See mandatory vs. preferred skill gaps clearly before tailoring your resume or cover letter.",
  },
  {
    icon: ShieldCheck,
    title: "You stay in final control",
    description:
      "Private resume storage and explicit review gates before any application is submitted.",
  },
];

export function AuthShell({
  title,
  description,
  children,
  footer,
  className,
}: AuthShellProps) {
  return (
    <div className={cn("min-h-screen grid lg:grid-cols-2", className)}>
      {/* Left Deep Forest brand panel */}
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-forest p-12 text-cream">
        {/* Subtle olive & ochre ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-olive/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-ochre/15 blur-3xl"
        />

        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre"
          >
            <BrandLogo tone="light" />
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ochre">
              Your AI-powered job search companion
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-cream">
              Find the right jobs. Build better applications. Let AI handle the
              repetitive work.
            </h2>
          </div>

          <ul className="space-y-5">
            {VALUE_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <li key={point.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-olive/80 border border-ochre/30 text-ochre">
                    <Icon className="size-4" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-cream">
                      {point.title}
                    </p>
                    <p className="text-xs leading-relaxed text-cream/72">
                      {point.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-cream/55 border-t border-sidebar-border pt-6">
          <span>JobPilot AI</span>
          <span>Private by design</span>
        </div>
      </aside>

      {/* Right Warm Cream form panel */}
      <main className="flex flex-col justify-center bg-cream px-6 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-md space-y-6">
          {/* Compact mobile brand mark */}
          <div className="lg:hidden">
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre"
            >
              <BrandLogo tone="dark" />
            </Link>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_2px_12px_rgba(40,54,24,0.06)] sm:p-8">
            <div className="mb-6 space-y-1.5">
              <h1 className="text-2xl font-semibold tracking-tight text-forest">
                {title}
              </h1>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
            {children}
          </div>

          {footer && (
            <div className="text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
