"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MapPin,
  Sparkles,
  Briefcase,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  SparkField,
  JumpingText,
  AnimatedCounter,
  FloatingCard,
  TiltCard,
  SparkCta,
} from "@/components/marketing/motion-primitives";

const SAMPLE_JOBS = [
  {
    role: "Software Engineer Intern",
    company: "Northstar Labs",
    location: "Bengaluru · Hybrid",
    score: 91,
    tag: "Strong match",
  },
  {
    role: "Backend Engineer I",
    company: "Kaveri Cloud",
    location: "Remote · India",
    score: 84,
    tag: "Good match",
  },
  {
    role: "Full-Stack Developer",
    company: "Verve Systems",
    location: "Pune · On-site",
    score: 79,
    tag: "Review gaps",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Drifting golden ochre & terracotta sparks */}
      <SparkField tone="light" />

      {/* Subtle animated contour geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute -top-10 left-1/2 -z-0 h-full w-[1400px] -translate-x-1/2 opacity-50"
      >
        <motion.path
          d="M-80 420C140 310 310 510 540 360C760 215 920 390 1280 180"
          stroke="#DDA15E"
          strokeWidth="1.2"
          strokeOpacity="0.55"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.path
          d="M-60 460C180 350 360 540 600 395C820 260 980 415 1280 230"
          stroke="#606C38"
          strokeWidth="1"
          strokeOpacity="0.28"
          strokeDasharray="6 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
        />
        <motion.circle
          cx="960"
          cy="140"
          r="190"
          fill="#DDA15E"
          fillOpacity="0.11"
          animate={{ scale: [1, 1.07, 1], opacity: [0.09, 0.14, 0.09] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="140"
          cy="490"
          r="150"
          fill="#606C38"
          fillOpacity="0.08"
          animate={{ scale: [1, 1.1, 1], opacity: [0.07, 0.12, 0.07] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial kinetic copy */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, type: "spring", stiffness: 260 }}
              whileHover={{ scale: 1.03 }}
              className="inline-flex items-center gap-2 rounded-full border border-olive/35 bg-card px-3.5 py-1.5 shadow-[0_2px_10px_rgba(40,54,24,0.06)]"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-copper opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-copper" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                Your AI-powered career assistant
              </span>
            </motion.div>

            <h1 className="text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-forest sm:text-5xl lg:text-[3.75rem]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Stop searching endlessly.
              </motion.span>
              <span className="mt-1 inline-flex flex-wrap items-baseline gap-x-2.5">
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14 }}
                >
                  Start
                </motion.span>
                <span className="relative inline-block text-copper">
                  <JumpingText
                    text="getting hired."
                    delay={0.28}
                    continuousWave
                  />
                  {/* Sparkle accent right above the word */}
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: [0.8, 1.3, 0.8],
                      rotate: [0, 25, 0],
                      opacity: [0.65, 1, 0.65],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -top-3 -right-5 text-ochre"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
                    </svg>
                  </motion.span>
                  {/* Animated hand-drawn underline */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 12"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-ochre"
                  >
                    <motion.path
                      d="M2 9.5C58 2.5 148 1.5 218 7.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.9, delay: 0.65, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base leading-relaxed text-forest/78 sm:text-lg"
            >
              Discover opportunities, craft job-specific resumes, and streamline
              applications — all from one intelligent workspace.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <SparkCta>
                <Button
                  asChild
                  variant="forest"
                  size="lg"
                  className="relative overflow-hidden h-12 rounded-lg px-6 text-sm font-medium shadow-[0_8px_22px_rgba(40,54,24,0.22)]"
                >
                  <Link href="/signup">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <span className="relative">Start your journey</span>
                    <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </SparkCta>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-lg border-forest/20 bg-card/85 px-6 text-sm font-medium text-forest hover:bg-secondary hover:border-olive/45"
                >
                  <Link href="#features">Explore features</Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex items-center gap-2.5 pt-1 text-xs font-medium text-muted-foreground"
            >
              <CheckCircle2 className="size-4 text-olive shrink-0" />
              <span>
                Built for students, graduates, and ambitious professionals.
              </span>
            </motion.div>
          </div>

          {/* Right: Interactive tilted workspace composition */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, type: "spring", stiffness: 120, damping: 18 }}
              className="relative mx-auto max-w-[580px] pt-6 pb-10 sm:px-6"
            >
              {/* Gently swaying angled backdrop plate */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: [-2.4, -1.2, -2.4] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute inset-x-10 top-10 bottom-14 rounded-2xl border border-ochre/45 bg-ochre/20"
              />

              {/* Primary Workspace Mockup with pointer tilt & warm spotlight */}
              <TiltCard>
                <div className="relative rounded-2xl border border-border bg-card shadow-[0_24px_60px_rgba(40,54,24,0.14)] overflow-hidden">
                  {/* Window Chrome */}
                  <div className="flex items-center justify-between border-b border-border bg-forest px-4 py-3 text-cream">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-ochre/90" />
                      <span className="size-2.5 rounded-full bg-olive" />
                      <span className="size-2.5 rounded-full bg-cream/30" />
                      <span className="ml-2 text-[11px] font-medium tracking-wide text-cream/85">
                        JobPilot Workspace
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-olive/80 px-2 py-0.5 text-[10px] font-medium text-cream border border-ochre/30">
                      <span className="size-1.5 rounded-full bg-ochre animate-pulse" />
                      Preview
                    </span>
                  </div>

                  {/* Inner Workspace Body */}
                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Top animated metrics row */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl border border-border bg-cream/75 p-3">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          Profile
                        </p>
                        <p className="mt-1 text-lg font-semibold text-forest">
                          <AnimatedCounter target={92} suffix="%" />
                        </p>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "92%" }}
                            transition={{ duration: 1.1, delay: 0.45, ease: "easeOut" }}
                            className="h-full rounded-full bg-olive"
                          />
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-cream/75 p-3">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          Strong Fits
                        </p>
                        <p className="mt-1 text-lg font-semibold text-forest">
                          <AnimatedCounter target={14} />
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-[10px] font-medium text-olive">
                          <TrendingUp className="size-3" />
                          Matched roles
                        </p>
                      </div>
                      <div className="rounded-xl border border-border bg-cream/75 p-3">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          Pipeline
                        </p>
                        <p className="mt-1 text-lg font-semibold text-forest">
                          <AnimatedCounter target={6} />
                        </p>
                        <p className="mt-1 text-[10px] font-medium text-copper">
                          2 awaiting review
                        </p>
                      </div>
                    </div>

                    {/* Recommended role list */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-0.5">
                        <span className="text-xs font-semibold text-forest">
                          Matched Opportunities
                        </span>
                        <span className="text-[10px] font-medium text-muted-foreground">
                          Sample preview
                        </span>
                      </div>

                      {SAMPLE_JOBS.map((job, idx) => (
                        <motion.div
                          key={job.role}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.45, delay: 0.45 + idx * 0.1 }}
                          whileHover={{
                            x: 4,
                            transition: { type: "spring", stiffness: 400, damping: 20 },
                          }}
                          className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                            idx === 0
                              ? "border-olive/45 bg-olive/[0.07]"
                              : "border-border bg-card hover:border-ochre/60"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary border border-border text-forest">
                              <Briefcase className="size-3.5" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-forest">
                                {job.role}
                              </p>
                              <p className="truncate text-[11px] text-muted-foreground flex items-center gap-1">
                                <span>{job.company}</span>
                                <span>·</span>
                                <MapPin className="size-2.5 shrink-0" />
                                <span className="truncate">{job.location}</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-0.5">
                            <span
                              className={`text-xs font-bold tabular-nums ${
                                job.score >= 85
                                  ? "text-olive"
                                  : job.score >= 80
                                    ? "text-copper"
                                    : "text-forest/70"
                              }`}
                            >
                              {job.score}% match
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                              {job.tag}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="rounded-xl border border-border bg-secondary/45 px-3.5 py-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-forest">
                          Application preparation
                        </span>
                        <span className="font-semibold text-olive">
                          Ready for approval
                        </span>
                      </div>
                      <div className="mt-2 grid grid-cols-4 gap-1.5">
                        {[0, 1, 2, 3].map((step) => (
                          <motion.span
                            key={step}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.5, delay: 0.7 + step * 0.14 }}
                            className={`h-1.5 origin-left rounded-full ${
                              step < 3 ? "bg-olive" : "bg-ochre animate-pulse"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Floating Card 1: Tailored Resume Preview (levitating) */}
              <FloatingCard
                amplitude={10}
                duration={4.8}
                className="mt-4 sm:mt-0 sm:absolute sm:bottom-2 sm:-left-4 w-full sm:w-56 z-20"
              >
                <div className="rounded-xl border border-border bg-card p-3.5 shadow-[0_14px_34px_rgba(40,54,24,0.16)] sm:-rotate-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-copper/15 text-copper">
                      <FileText className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-forest">
                        Resume Tailored
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        ATS single-column · v2
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {["TypeScript", "Node.js", "PostgreSQL"].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-olive/12 px-1.5 py-0.5 text-[10px] font-medium text-olive"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FloatingCard>

              {/* Floating Card 2: AI Copilot Notification (levitating) */}
              <FloatingCard
                amplitude={9}
                duration={5.4}
                delay={0.6}
                className="mt-3 sm:mt-0 sm:absolute sm:top-0 sm:-right-3 w-full sm:w-56 z-20"
              >
                <div className="rounded-xl border border-ochre/60 bg-forest px-3.5 py-3 text-cream shadow-[0_16px_34px_rgba(40,54,24,0.26)] sm:rotate-2">
                  <div className="flex items-start gap-2.5">
                    <motion.span
                      animate={{ rotate: [0, 14, -14, 0], scale: [1, 1.15, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-ochre/20 text-ochre"
                    >
                      <Sparkles className="size-3.5" />
                    </motion.span>
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-semibold text-cream">
                        Copilot paused for review
                      </p>
                      <p className="text-[10px] leading-snug text-cream/78">
                        4 answers drafted from your profile. Approve before submit.
                      </p>
                    </div>
                  </div>
                </div>
              </FloatingCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
