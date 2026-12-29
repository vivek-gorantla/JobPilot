"use client";

import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Sparkles,
  Check,
  FileText,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Clock,
  Briefcase,
  CheckCircle2,
  Bookmark,
} from "lucide-react";

import { TiltCard, AnimatedCounter } from "@/components/marketing/motion-primitives";

/**
 * Shared editorial canvas framing each custom product illustration
 * with subtle 3D pointer tilt and warm ochre spotlight sheen.
 */
function IllustrationFrame({
  children,
  accent = "olive",
}: {
  children: React.ReactNode;
  accent?: "olive" | "ochre" | "copper";
}) {
  const glow =
    accent === "copper"
      ? "bg-copper/15"
      : accent === "ochre"
        ? "bg-ochre/25"
        : "bg-olive/18";

  return (
    <TiltCard>
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-cream to-secondary/60 p-6 sm:p-8 shadow-[0_14px_40px_rgba(10,10,10,0.07)] transition-shadow duration-300 group-hover:shadow-[0_22px_54px_rgba(10,10,10,0.12)]">
        {/* Breathing ambient glow */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className={`pointer-events-none absolute -top-16 -right-16 size-56 rounded-full blur-3xl ${glow}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(#003049 0.7px, transparent 0.7px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </TiltCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Feature 01 — Job Discovery: Sleek laptop + floating opportunity cards      */
/* -------------------------------------------------------------------------- */
export function DiscoveryIllustration() {
  return (
    <IllustrationFrame accent="olive">
      <div className="space-y-4">
        <div className="mx-auto max-w-[440px]">
          <div className="rounded-t-xl border border-forest/20 bg-forest p-1.5 shadow-lg">
            <div className="flex items-center gap-1.5 px-2 pb-1.5">
              <span className="size-1.5 rounded-full bg-ochre/85" />
              <span className="size-1.5 rounded-full bg-olive" />
              <span className="size-1.5 rounded-full bg-cream/30" />
            </div>
            <div className="rounded-lg bg-card p-3.5 space-y-3">
              {/* Animated search bar */}
              <div className="flex items-center gap-2 rounded-lg border border-border bg-cream/85 px-3 py-2">
                <motion.span
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Search className="size-3.5 text-olive shrink-0" />
                </motion.span>
                <span className="text-xs text-forest/80 truncate">
                  Software Engineer Intern · Remote
                </span>
                <span className="ml-auto rounded bg-forest px-2 py-0.5 text-[10px] font-medium text-cream">
                  Filter
                </span>
              </div>

              {/* Interactive chips */}
              <div className="flex flex-wrap gap-1.5">
                {["Bengaluru", "Remote", "Internship", "TypeScript"].map(
                  (chip, idx) => (
                    <motion.span
                      key={chip}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium cursor-default ${
                        idx < 2
                          ? "border-olive/40 bg-olive/12 text-olive"
                          : "border-border bg-secondary/70 text-forest/80"
                      }`}
                    >
                      {idx === 0 && <MapPin className="size-2.5" />}
                      {chip}
                    </motion.span>
                  )
                )}
              </div>

              {/* Compact result cards */}
              <div className="grid gap-2">
                {[
                  {
                    title: "Frontend Engineer Intern",
                    meta: "Arbor Tech · Bengaluru",
                    source: "Direct feed",
                    saved: true,
                  },
                  {
                    title: "SDE I — Platform",
                    meta: "Meridian Pay · Remote",
                    source: "Public API",
                    saved: false,
                  },
                ].map((role) => (
                  <motion.div
                    key={role.title}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 shadow-xs hover:border-olive/45"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-forest">
                        {role.title}
                      </p>
                      <p className="truncate text-[10px] text-muted-foreground">
                        {role.meta} · {role.source}
                      </p>
                    </div>
                    <Bookmark
                      className={`size-3.5 shrink-0 ${
                        role.saved
                          ? "fill-copper text-copper"
                          : "text-muted-foreground/50"
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto h-2.5 w-[108%] -ml-[4%] rounded-b-xl bg-gradient-to-b from-forest/85 to-forest shadow-md" />
        </div>

        {/* Bottom status pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium text-forest shadow-xs">
            <span className="size-1.5 rounded-full bg-olive animate-pulse" />
            Multiple compliant sources
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ochre/50 bg-ochre/20 px-3 py-1 text-[11px] font-medium text-forest shadow-xs">
            <Clock className="size-3 text-copper" />
            Deduplicated listings
          </span>
        </div>
      </div>
    </IllustrationFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Feature 02 — Resume Tailoring: Overlapping original & ATS tailored sheets  */
/* -------------------------------------------------------------------------- */
export function ResumeTailorIllustration() {
  return (
    <IllustrationFrame accent="ochre">
      <div className="relative mx-auto flex max-w-[460px] flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 py-2">
        {/* Background Original Resume */}
        <motion.div
          whileHover={{ rotate: -6, x: -6 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="sm:w-48 shrink-0 rounded-xl border border-border bg-card/90 p-4 shadow-sm sm:-rotate-3 sm:-mr-6 z-0"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Original
            </span>
            <FileText className="size-3.5 text-muted-foreground" />
          </div>
          <div className="space-y-2.5">
            <div className="h-2.5 w-24 rounded bg-forest/20" />
            <div className="h-1.5 w-32 rounded bg-border" />
            <div className="pt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-border" />
              <div className="h-1.5 w-5/6 rounded bg-border" />
              <div className="h-1.5 w-2/3 rounded bg-border" />
            </div>
            <div className="pt-2 flex flex-wrap gap-1">
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[9px] text-muted-foreground">
                C++
              </span>
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[9px] text-muted-foreground">
                SQL
              </span>
              <span className="rounded bg-secondary px-1.5 py-0.5 text-[9px] text-muted-foreground">
                React
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center Pulsing AI Sparkle */}
        <motion.div
          animate={{
            rotate: [0, 180, 360],
            scale: [1, 1.12, 1],
          }}
          transition={{
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative z-20 mx-auto sm:mx-0 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-ochre bg-forest text-ochre shadow-[0_0_20px_rgba(102,155,188,0.45)]"
        >
          <Sparkles className="size-4" />
        </motion.div>

        {/* Foreground Tailored ATS Resume */}
        <motion.div
          whileHover={{ y: -5, rotate: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 18 }}
          className="relative z-10 flex-1 rounded-xl border border-olive/45 bg-card p-4 shadow-[0_18px_40px_rgba(10,10,10,0.12)] sm:rotate-1 sm:-ml-4"
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-olive">
                Tailored · ATS v2
              </span>
              <p className="text-xs font-semibold text-forest">
                Backend Engineer Focus
              </p>
            </div>
            <span className="rounded-md bg-olive/15 px-2 py-0.5 text-[10px] font-semibold text-olive">
              Verified
            </span>
          </div>

          <div className="mt-3 space-y-2.5">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-copper">
                Aligned Summary
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-forest/80">
                Full-stack student developer specializing in Node.js APIs and
                relational databases. Built production-ready REST services.
              </p>
            </div>

            <div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                Emphasized Skills
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {["Node.js", "PostgreSQL", "TypeScript", "REST APIs"].map(
                  (skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.08, y: -1 }}
                      className="rounded-md bg-olive/12 border border-olive/25 px-1.5 py-0.5 text-[9px] font-medium text-olive cursor-default"
                    >
                      {skill}
                    </motion.span>
                  )
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-lg bg-ochre/20 px-2.5 py-1.5 text-[10px] font-medium text-forest">
              <Check className="size-3 text-olive shrink-0" />
              Dates, employers &amp; facts preserved
            </div>
          </div>
        </motion.div>
      </div>
    </IllustrationFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Feature 03 — Copilot Browser Assist: Form autofill + explicit approve gate */
/* -------------------------------------------------------------------------- */
export function CopilotApplyIllustration() {
  return (
    <IllustrationFrame accent="copper">
      <div className="mx-auto max-w-[440px] rounded-xl border border-border bg-card shadow-[0_18px_40px_rgba(10,10,10,0.11)] overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border bg-secondary/70 px-3.5 py-2.5">
          <div className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-copper/70" />
            <span className="size-2 rounded-full bg-ochre" />
            <span className="size-2 rounded-full bg-olive/80" />
          </div>
          <div className="flex-1 rounded-md border border-border bg-card px-2.5 py-1 text-[10px] text-muted-foreground truncate">
            careers.example-portal.com/apply/sde-intern
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-forest">
              Application Form
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-ochre/25 px-2 py-0.5 text-[10px] font-medium text-forest">
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2.8, repeat: Infinity }}
              >
                <Sparkles className="size-2.5 text-copper" />
              </motion.span>
              Assisted fill
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-olive/35 bg-olive/[0.06] px-2.5 py-2">
              <p className="text-[9px] text-muted-foreground">Full Name</p>
              <p className="text-[11px] font-medium text-forest">
                Aarav Sharma
              </p>
            </div>
            <div className="rounded-lg border border-olive/35 bg-olive/[0.06] px-2.5 py-2">
              <p className="text-[9px] text-muted-foreground">Resume File</p>
              <p className="truncate text-[11px] font-medium text-olive">
                Aarav_ATS_v2.pdf
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-olive/35 bg-olive/[0.06] px-2.5 py-2 space-y-1">
            <div className="flex items-center justify-between">
              <p className="text-[9px] text-muted-foreground">
                Why this role? (AI draft from verified profile)
              </p>
              <CheckCircle2 className="size-3 text-olive" />
            </div>
            <p className="text-[10px] leading-snug text-forest/80">
              My experience building REST APIs with TypeScript and PostgreSQL
              aligns closely with your backend platform internship...
            </p>
          </div>

          {/* Pulsing approval gate */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-copper/45 bg-forest px-3.5 py-3 text-cream">
            <div className="flex items-start gap-2">
              <span className="relative mt-0.5 flex shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ochre/60 opacity-75" />
                <ShieldCheck className="relative size-4 text-ochre" />
              </span>
              <div>
                <p className="text-[11px] font-semibold">
                  Paused before final submit
                </p>
                <p className="text-[10px] text-cream/75">
                  Review all fields before approving.
                </p>
              </div>
            </div>
            <motion.span
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-copper px-3 py-1.5 text-[11px] font-medium text-cream shadow-sm cursor-pointer"
            >
              Approve
              <ArrowRight className="size-3" />
            </motion.span>
          </div>
        </div>
      </div>
    </IllustrationFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Feature 04 — Compatibility Matching: Live animated gauge & skill bars      */
/* -------------------------------------------------------------------------- */
export function MatchScoreIllustration() {
  const score = 87;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <IllustrationFrame accent="olive">
      <div className="mx-auto max-w-[440px] space-y-3.5">
        <div className="flex flex-col sm:flex-row items-center gap-5 rounded-xl border border-border bg-card p-5 shadow-[0_14px_36px_rgba(10,10,10,0.09)]">
          {/* Animated radial stroke gauge */}
          <div className="relative flex size-28 shrink-0 items-center justify-center">
            <svg viewBox="0 0 110 110" className="size-full -rotate-90">
              <circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="10"
              />
              <motion.circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="#003049"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: dashOffset }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold tracking-tight text-forest">
                <AnimatedCounter target={score} suffix="%" />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-olive">
                Strong fit
              </span>
            </div>
          </div>

          {/* Animated skill breakdown bars */}
          <div className="w-full flex-1 space-y-2.5">
            <p className="text-xs font-semibold text-forest">
              Compatibility breakdown
            </p>
            {[
              { label: "Core skills", value: 92, color: "bg-olive" },
              { label: "Role alignment", value: 85, color: "bg-forest" },
              { label: "Preferred extras", value: 64, color: "bg-ochre" },
            ].map((bar, idx) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">{bar.label}</span>
                  <span className="font-semibold text-forest tabular-nums">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bar.value}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + idx * 0.12,
                      ease: "easeOut",
                    }}
                    className={`h-full rounded-full ${bar.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Matched vs Gap cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-olive/35 bg-card p-3 space-y-2">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-olive">
              <CheckCircle2 className="size-3.5" />
              Matched skills
            </p>
            <div className="flex flex-wrap gap-1">
              {["Node.js", "PostgreSQL", "TypeScript"].map((s) => (
                <motion.span
                  key={s}
                  whileHover={{ y: -2 }}
                  className="rounded bg-olive/12 px-1.5 py-0.5 text-[10px] font-medium text-forest cursor-default"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-ochre/55 bg-card p-3 space-y-2">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-copper">
              <AlertCircle className="size-3.5" />
              Skill gaps
            </p>
            <div className="flex flex-wrap gap-1">
              {["AWS S3", "Redis"].map((s) => (
                <motion.span
                  key={s}
                  whileHover={{ y: -2 }}
                  className="rounded bg-ochre/22 px-1.5 py-0.5 text-[10px] font-medium text-forest cursor-default"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IllustrationFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Feature 05 — Application Tracker: Interactive bouncing Kanban board        */
/* -------------------------------------------------------------------------- */
export function PipelineKanbanIllustration() {
  const columns = [
    {
      label: "Applied",
      dot: "bg-forest/50",
      cards: [
        { role: "SWE Intern", co: "Kaveri Cloud" },
        { role: "UI Engineer", co: "Solis Apps" },
      ],
    },
    {
      label: "Shortlisted",
      dot: "bg-ochre",
      cards: [{ role: "Backend I", co: "Northstar" }],
    },
    {
      label: "Interview",
      dot: "bg-copper",
      cards: [{ role: "Full-Stack", co: "Verve Labs" }],
    },
    {
      label: "Offer",
      dot: "bg-olive",
      cards: [{ role: "SDE Intern", co: "Arbor Tech" }],
    },
  ];

  return (
    <IllustrationFrame accent="ochre">
      <div className="rounded-xl border border-border bg-card p-3.5 shadow-[0_14px_36px_rgba(10,10,10,0.09)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-border">
          <div className="flex items-center gap-2">
            <Briefcase className="size-3.5 text-olive" />
            <span className="text-xs font-semibold text-forest">
              Application Pipeline
            </span>
          </div>
          <span className="text-[10px] font-medium text-muted-foreground">
            Illustrative board
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {columns.map((col, colIdx) => (
            <div
              key={col.label}
              className="rounded-lg bg-cream/85 border border-border/80 p-2 space-y-2"
            >
              <div className="flex items-center gap-1.5">
                <span className={`size-1.5 rounded-full ${col.dot}`} />
                <span className="text-[10px] font-semibold text-forest">
                  {col.label}
                </span>
                <span className="ml-auto text-[10px] text-muted-foreground tabular-nums">
                  {col.cards.length}
                </span>
              </div>

              <div className="space-y-1.5">
                {col.cards.map((c, cardIdx) => (
                  <motion.div
                    key={c.role}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 20,
                      delay: colIdx * 0.08 + cardIdx * 0.06,
                    }}
                    whileHover={{
                      y: -4,
                      scale: 1.04,
                      rotate: colIdx % 2 === 0 ? -1.5 : 1.5,
                      transition: { type: "spring", stiffness: 450, damping: 16 },
                    }}
                    className={`rounded-md border p-2 bg-card shadow-xs cursor-pointer ${
                      col.label === "Offer"
                        ? "border-olive/50 shadow-[0_4px_12px_rgba(0,48,73,0.16)]"
                        : col.label === "Interview"
                          ? "border-copper/45"
                          : "border-border"
                    }`}
                  >
                    <p className="text-[10px] font-semibold text-forest leading-tight">
                      {c.role}
                    </p>
                    <p className="mt-0.5 text-[9px] text-muted-foreground truncate">
                      {c.co}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </IllustrationFrame>
  );
}
