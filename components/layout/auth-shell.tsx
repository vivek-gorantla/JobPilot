"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  FileSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SparkField } from "@/components/marketing/motion-primitives";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  badge?: string;
  artworkSrc?: string;
  artworkAlt?: string;
  monochrome?: boolean;
  className?: string;
}

const VALUE_POINTS = [
  {
    icon: FileSearch,
    title: "Evidence-backed resume parsing",
    description:
      "Structured profile extraction from PDF or DOCX — zero invented details.",
  },
  {
    icon: Sparkles,
    title: "Honest job match scoring",
    description:
      "Mandatory vs. preferred skill gaps shown clearly before you tailor.",
  },
  {
    icon: ShieldCheck,
    title: "Explicit approval gates",
    description:
      "Private resume storage and human sign-off before every submission.",
  },
];

function MonochromeLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-[10px] border",
          inverted
            ? "bg-white text-black border-white/20"
            : "bg-black text-white border-black/15"
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.4"
            strokeDasharray="2 2"
          />
          <path
            d="M6.5 13.8L17.5 6.8L13.6 17.8L11.2 12.8L6.5 13.8Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span
        className={cn(
          "text-[17px] font-bold tracking-tight leading-none",
          inverted ? "text-white" : "text-black"
        )}
      >
        JobPilot
      </span>
    </span>
  );
}

export function AuthShell({
  title,
  description,
  children,
  footer,
  badge,
  artworkSrc,
  artworkAlt = "JobPilot geometric illustration",
  monochrome = false,
  className,
}: AuthShellProps) {
  return (
    <div
      className={cn(
        "min-h-screen lg:h-screen lg:overflow-hidden grid lg:grid-cols-[1.06fr_1fr]",
        monochrome ? "bg-white text-black" : "bg-cream text-forest",
        className
      )}
    >
      {/* Left panel: either fixed full-viewport custom artwork or editorial brand panel */}
      {artworkSrc ? (
        <aside className="relative hidden lg:flex lg:sticky lg:top-0 lg:h-screen flex-col justify-between overflow-hidden bg-white border-r border-neutral-200 p-8 xl:p-10">
          <Link
            href="/"
            className="relative z-10 inline-flex w-fit items-center rounded-xl border border-neutral-200 bg-white px-3.5 py-2 shadow-xs transition-colors hover:bg-neutral-50"
          >
            <MonochromeLogo />
          </Link>

          <div className="relative my-4 flex-1 min-h-0 w-full">
            <Image
              src={artworkSrc}
              alt={artworkAlt}
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 0vw"
              className="object-contain object-center"
            />
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-neutral-200 pt-4 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-2 font-medium text-black">
              <span className="size-1.5 rounded-full bg-black" />
              Your AI-powered career workspace
            </span>
            <span>Search · Match · Tailor · Track</span>
          </div>
        </aside>
      ) : (
        <aside
          className={cn(
            "relative hidden lg:flex flex-col justify-between overflow-hidden px-12 py-10 xl:px-16",
            monochrome ? "bg-[#0A0A0A] text-white" : "bg-forest text-cream"
          )}
        >
          {!monochrome && <SparkField tone="dark" className="opacity-55" />}

          {/* Ambient monochrome lighting */}
          {monochrome ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.09]"
                style={{
                  backgroundImage:
                    "radial-gradient(#ffffff 0.75px, transparent 0.75px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 600 800"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
              >
                <path
                  d="M-60 620C120 490 250 710 460 510C560 415 620 450 680 390"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <path
                  d="M-60 670C140 530 280 740 490 555C590 465 640 495 700 440"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
              </svg>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 size-[420px] rounded-full bg-olive/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 size-[380px] rounded-full bg-ochre/16 blur-3xl"
              />
            </>
          )}

          {/* Top logo */}
          <div className="relative z-10 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {monochrome ? (
                <MonochromeLogo inverted />
              ) : (
                <BrandLogo tone="light" />
              )}
            </Link>
            <span
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] font-medium",
                monochrome
                  ? "border-white/20 bg-white/10 text-white/85"
                  : "border-ochre/30 bg-olive/40 text-ochre"
              )}
            >
              Candidate Workspace
            </span>
          </div>

          {/* Center story */}
          <div className="relative z-10 my-auto py-10 max-w-lg space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <p
                className={cn(
                  "inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]",
                  monochrome ? "text-neutral-400" : "text-ochre"
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    monochrome ? "bg-white" : "bg-ochre"
                  )}
                />
                Your AI-powered job search companion
              </p>
              <h2 className="text-[2.15rem] xl:text-[2.5rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                Find the right jobs.{" "}
                <span className={monochrome ? "text-neutral-400" : "text-ochre"}>
                  Build better applications.
                </span>{" "}
                Stay in control.
              </h2>
            </motion.div>

            {/* Compact monochrome workflow card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "rounded-2xl border p-4 space-y-3",
                monochrome
                  ? "border-white/15 bg-white/[0.04]"
                  : "border-cream/12 bg-cream/[0.06] backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
              )}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-white">
                  Guided Application Flow
                </span>
                <span
                  className={cn(
                    "rounded-md px-2 py-0.5 text-[10px] font-medium",
                    monochrome
                      ? "bg-white text-black"
                      : "bg-olive/75 text-cream"
                  )}
                >
                  3 steps
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Profile", state: "Verified", active: true },
                  { label: "Match", state: "Scored", active: true },
                  { label: "Review", state: "Approval", active: false },
                ].map((step) => (
                  <div
                    key={step.label}
                    className={cn(
                      "rounded-xl border px-3 py-2.5",
                      monochrome
                        ? step.active
                          ? "border-white/30 bg-white/10"
                          : "border-white/10 bg-black/50"
                        : step.active
                          ? "border-ochre/30 bg-olive/35"
                          : "border-cream/12 bg-forest/60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-semibold text-white">
                        {step.label}
                      </span>
                      <CheckCircle2
                        className={cn(
                          "size-3.5",
                          monochrome
                            ? step.active
                              ? "text-white"
                              : "text-neutral-600"
                            : step.active
                              ? "text-ochre"
                              : "text-cream/35"
                        )}
                      />
                    </div>
                    <p
                      className={cn(
                        "mt-1 text-[10px]",
                        monochrome ? "text-neutral-400" : "text-cream/65"
                      )}
                    >
                      {step.state}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Value points */}
            <ul className="space-y-4">
              {VALUE_POINTS.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <motion.li
                    key={point.title}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.22 + idx * 0.08 }}
                    className="flex items-start gap-3.5"
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border",
                        monochrome
                          ? "bg-white/10 border-white/20 text-white"
                          : "bg-olive/65 border-ochre/25 text-ochre"
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {point.title}
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 text-xs leading-relaxed",
                          monochrome ? "text-neutral-400" : "text-cream/68"
                        )}
                      >
                        {point.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <div
            className={cn(
              "relative z-10 flex items-center justify-between border-t pt-5 text-xs",
              monochrome
                ? "border-white/12 text-neutral-500"
                : "border-cream/10 text-cream/55"
            )}
          >
            <span>JobPilot · Built for ambitious careers</span>
            <span>Private by design</span>
          </div>
        </aside>
      )}

      {/* Right form panel — scrolls independently if viewport height is short */}
      <main
        className={cn(
          "relative flex flex-col justify-between px-5 py-6 sm:px-10 lg:h-screen lg:overflow-y-auto lg:px-14 lg:py-8",
          monochrome ? "bg-white" : "bg-cream"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: monochrome
              ? "radial-gradient(#0a0a0a 0.55px, transparent 0.55px)"
              : "radial-gradient(#003049 0.6px, transparent 0.6px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="lg:hidden">
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              {monochrome ? <MonochromeLogo /> : <BrandLogo tone="dark" />}
            </Link>
          </div>
          <Link
            href="/"
            className={cn(
              "ml-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium shadow-xs transition-colors",
              monochrome
                ? "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 hover:text-black"
                : "border-border bg-card/85 text-forest/80 hover:bg-secondary hover:text-forest"
            )}
          >
            <ArrowLeft className="size-3.5" />
            Back to home
          </Link>
        </div>

        {/* Centered form card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto my-8 w-full max-w-[440px]"
        >
          <div
            className={cn(
              "relative rounded-2xl border p-7 sm:p-9",
              monochrome
                ? "border-neutral-200 bg-white shadow-[0_18px_48px_rgba(0,0,0,0.06)]"
                : "border-border bg-card shadow-[0_20px_50px_rgba(10,10,10,0.08)]"
            )}
          >
            <div className="mb-7 space-y-2">
              {badge && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                    monochrome
                      ? "border-neutral-200 bg-neutral-100 text-neutral-900"
                      : "border-olive/25 bg-olive/10 text-olive"
                  )}
                >
                  <Sparkles className="size-3" />
                  {badge}
                </span>
              )}
              <h1
                className={cn(
                  "text-[1.85rem] font-extrabold tracking-[-0.03em] leading-tight",
                  monochrome ? "text-black" : "text-forest"
                )}
              >
                {title}
              </h1>
              <p
                className={cn(
                  "text-sm leading-relaxed",
                  monochrome ? "text-neutral-600" : "text-muted-foreground"
                )}
              >
                {description}
              </p>
            </div>

            {children}

            {footer && (
              <div
                className={cn(
                  "mt-6 border-t pt-5 text-center text-sm",
                  monochrome
                    ? "border-neutral-200 text-neutral-600"
                    : "border-border/80 text-muted-foreground"
                )}
              >
                {footer}
              </div>
            )}
          </div>
        </motion.div>

        <p
          className={cn(
            "relative z-10 text-center text-[11px]",
            monochrome ? "text-neutral-500" : "text-muted-foreground"
          )}
        >
          Protected with encrypted sessions · Your resumes remain private.
        </p>
      </main>
    </div>
  );
}
