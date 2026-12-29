"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import {
  DiscoveryIllustration,
  ResumeTailorIllustration,
  CopilotApplyIllustration,
  MatchScoreIllustration,
  PipelineKanbanIllustration,
} from "@/components/marketing/feature-illustrations";

interface FeatureItem {
  number: string;
  eyebrow: string;
  headline: string;
  description: string;
  points: string[];
  ctaLabel: string;
  href: string;
  imageSide: "left" | "right";
  illustration: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    number: "01",
    eyebrow: "Job Discovery",
    headline: "Less scrolling. More relevant opportunities.",
    description:
      "JobPilot gathers roles across compliant public feeds, official APIs, and career pages — filtered around your skills, experience level, preferred locations, and career goals.",
    points: [
      "Personalized job discovery.",
      "Multiple job-source integrations.",
      "Fresh, deduplicated opportunity discovery.",
    ],
    ctaLabel: "Explore this feature",
    href: "/signup",
    imageSide: "left",
    illustration: <DiscoveryIllustration />,
  },
  {
    number: "02",
    eyebrow: "ATS Resume Studio",
    headline: "One profile. Resumes tailored to every role.",
    description:
      "Start with one verified candidate profile. For every job description, JobPilot reorganizes and sharpens your real experience into clean, single-column ATS-friendly resumes — never inventing history or skills.",
    points: [
      "Job-description analysis.",
      "ATS-friendly resume generation.",
      "Relevant skill and experience alignment.",
    ],
    ctaLabel: "Explore this feature",
    href: "/signup",
    imageSide: "right",
    illustration: <ResumeTailorIllustration />,
  },
  {
    number: "03",
    eyebrow: "Application Copilot",
    headline: "Let your AI copilot handle the busywork.",
    description:
      "Draft grounded application responses from your profile, assist with supported browser form fields, and keep a mandatory human review gate before any final submission.",
    points: [
      "Intelligent form autofill on supported flows.",
      "Context-aware application answers.",
      "User-controlled application submission.",
    ],
    ctaLabel: "Explore this feature",
    href: "/signup",
    imageSide: "left",
    illustration: <CopilotApplyIllustration />,
  },
  {
    number: "04",
    eyebrow: "Compatibility Engine",
    headline: "Understand your match before you apply.",
    description:
      "Replace guesswork with clear scoring. JobPilot separates mandatory requirements from preferred skills so you know where you shine, what's missing, and which roles deserve your best effort.",
    points: [
      "Job compatibility percentage.",
      "Skill-gap identification.",
      "Actionable improvement suggestions.",
    ],
    ctaLabel: "Explore this feature",
    href: "/signup",
    imageSide: "right",
    illustration: <MatchScoreIllustration />,
  },
  {
    number: "05",
    eyebrow: "Career Tracker",
    headline: "Never lose track of an opportunity again.",
    description:
      "Keep saved roles, tailored resume versions, cover letters, notes, and interview milestones organized inside one calm pipeline from first click to final offer.",
    points: [
      "Visual application pipeline.",
      "Interview and status tracking.",
      "Centralized opportunity management.",
    ],
    ctaLabel: "Explore this feature",
    href: "/signup",
    imageSide: "left",
    illustration: <PipelineKanbanIllustration />,
  },
];

export function FeatureStorytelling() {
  return (
    <section
      id="features"
      className="bg-cream py-20 sm:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Intro */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-24 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
            Everything you need, thoughtfully connected
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-forest sm:text-4xl lg:text-[2.65rem] leading-[1.12]">
            A calmer, smarter way to navigate your job search.
          </h2>
          <p className="text-base text-forest/75 leading-relaxed">
            Every step — from discovering a role to tracking an interview —
            shares one verified profile so you never repeat yourself.
          </p>
        </div>

        {/* Alternating Two-Column Rows */}
        <div className="space-y-24 sm:space-y-32">
          {FEATURES.map((feature) => {
            const isImageLeft = feature.imageSide === "left";

            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Illustration column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {feature.illustration}
                </div>

                {/* Content column */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isImageLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="inline-flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-copper tabular-nums">
                      {feature.number}
                    </span>
                    <span className="h-px w-6 bg-ochre" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">
                      {feature.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-[-0.02em] leading-[1.18] text-forest sm:text-3xl lg:text-[2.15rem]">
                    {feature.headline}
                  </h3>

                  <p className="text-base leading-relaxed text-forest/78 max-w-xl">
                    {feature.description}
                  </p>

                  <ul className="space-y-3 pt-1">
                    {feature.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3 text-sm font-medium text-forest"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                          <Check className="size-3.5" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={feature.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-copper"
                    >
                      {feature.ctaLabel}
                      <ArrowRight className="size-4 text-copper transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
