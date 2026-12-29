"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  KanbanSquare,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

const SHOWCASE_JOBS = [
  {
    title: "Software Engineer Intern",
    company: "Northstar Labs",
    location: "Bengaluru · Hybrid",
    score: 91,
    status: "Resume Ready",
  },
  {
    title: "Backend Developer I",
    company: "Kaveri Cloud",
    location: "Remote · India",
    score: 86,
    status: "Awaiting Review",
  },
  {
    title: "Full-Stack Engineer",
    company: "Arbor Systems",
    location: "Hyderabad · On-site",
    score: 79,
    status: "Saved",
  },
];

const SHOWCASE_APPS = [
  { role: "SWE Intern — Northstar Labs", stage: "Resume Ready", tone: "olive" },
  { role: "Backend I — Kaveri Cloud", stage: "Awaiting Approval", tone: "ochre" },
  { role: "Frontend Intern — Solis Apps", stage: "Interview", tone: "copper" },
  { role: "Platform Eng — Verve Systems", stage: "Submitted", tone: "forest" },
];

const ACTIVITY_BARS = [
  { day: "Mon", resumes: 2, apps: 1 },
  { day: "Tue", resumes: 3, apps: 2 },
  { day: "Wed", resumes: 1, apps: 1 },
  { day: "Thu", resumes: 4, apps: 3 },
  { day: "Fri", resumes: 2, apps: 2 },
  { day: "Sat", resumes: 1, apps: 0 },
  { day: "Sun", resumes: 2, apps: 1 },
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = React.useState<"overview" | "matches" | "apps">("overview");

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-14 space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-copper">
            Workspace preview
          </p>
          <h2 className="text-4xl font-black tracking-[-0.045em] text-forest sm:text-5xl lg:text-[3.35rem] leading-[1.02]">
            Your entire career search. One intelligent workspace.
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-forest/75 leading-relaxed">
            An illustrative preview of how your profile, job matches, tailored
            resumes, and application progress come together inside JobPilot.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-border bg-card shadow-[0_28px_70px_rgba(10,10,10,0.12)] overflow-hidden"
        >
          {/* Window Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/60 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-copper/70" />
              <span className="size-2.5 rounded-full bg-ochre" />
              <span className="size-2.5 rounded-full bg-olive/80" />
              <span className="ml-3 hidden sm:inline rounded-md border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                app.jobpilot.ai / dashboard
              </span>
            </div>

            {/* Animated sliding tab switcher */}
            <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "matches", label: "Matches" },
                  { id: "apps", label: "Pipeline" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "text-cream"
                      : "text-forest/70 hover:text-forest"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="showcaseActiveTab"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-forest"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 min-h-[480px]">
            {/* Mini Deep Forest Sidebar */}
            <aside className="hidden lg:flex lg:col-span-2 flex-col justify-between bg-forest p-4 text-cream">
              <div className="space-y-5">
                <div className="px-2 pt-1">
                  <p className="text-sm font-semibold tracking-tight text-cream">
                    JobPilot <span className="text-ochre">AI</span>
                  </p>
                  <p className="text-[10px] text-cream/55">Sample preview</p>
                </div>

                <nav className="space-y-1 text-xs">
                  {[
                    { icon: LayoutDashboard, label: "Overview", active: activeTab === "overview", tab: "overview" as const },
                    { icon: Briefcase, label: "Matches", active: activeTab === "matches", tab: "matches" as const },
                    { icon: FileText, label: "Resumes", active: false, tab: "overview" as const },
                    { icon: KanbanSquare, label: "Applications", active: activeTab === "apps", tab: "apps" as const },
                    { icon: Sparkles, label: "AI Assistant", active: false, tab: "overview" as const },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveTab(item.tab)}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                          item.active
                            ? "bg-olive text-cream font-medium"
                            : "text-cream/70 hover:bg-sidebar-accent hover:text-cream"
                        }`}
                      >
                        <Icon className={`size-3.5 ${item.active ? "text-ochre" : ""}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="rounded-xl bg-sidebar-accent border border-sidebar-border p-3">
                <p className="text-[10px] font-semibold text-ochre">
                  Sample Candidate
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-cream">
                  Final-Year CS Student
                </p>
                <p className="text-[10px] text-cream/60">Illustrative UI</p>
              </div>
            </aside>

            {/* Main Workspace Panel */}
            <div className="lg:col-span-10 bg-cream/60 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-forest">
                    Good morning — here&apos;s your search snapshot
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Illustrative sample data shown to preview the workspace layout.
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2">
                  <div className="text-right">
                    <p className="text-[10px] font-medium text-muted-foreground">
                      Profile completion
                    </p>
                    <p className="text-sm font-bold text-olive tabular-nums">
                      92% ready
                    </p>
                  </div>
                  <div className="relative flex size-9 items-center justify-center">
                    <svg viewBox="0 0 36 36" className="size-full -rotate-90">
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="4"
                      />
                      <motion.circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#003049"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="88"
                        initial={{ strokeDashoffset: 88 }}
                        whileInView={{ strokeDashoffset: 7 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 xl:grid-cols-12">
                <div className="xl:col-span-8 space-y-5">
                  <AnimatePresence mode="wait">
                    {activeTab !== "apps" && (
                      <motion.div
                        key="jobs-card"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.24 }}
                        className="rounded-xl border border-border bg-card p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-forest">
                            Recommended opportunities
                          </h4>
                          <span className="text-[11px] font-medium text-olive">
                            Sorted by match score
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {SHOWCASE_JOBS.map((job) => (
                            <motion.div
                              key={job.title}
                              whileHover={{ x: 4 }}
                              transition={{ type: "spring", stiffness: 400, damping: 22 }}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-border bg-cream/40 px-3.5 py-2.5 hover:border-ochre/60"
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-forest truncate">
                                  {job.title}
                                </p>
                                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                  <span>{job.company}</span>
                                  <span>·</span>
                                  <MapPin className="size-3 shrink-0" />
                                  <span>{job.location}</span>
                                </p>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-forest">
                                  {job.status}
                                </span>
                                <span className="text-xs font-bold text-olive tabular-nums">
                                  {job.score}%
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-border bg-card p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-forest">
                          Recent applications
                        </h4>
                        <Clock className="size-3.5 text-muted-foreground" />
                      </div>
                      <ul className="space-y-2">
                        {SHOWCASE_APPS.map((app) => (
                          <li
                            key={app.role}
                            className="flex items-center justify-between gap-2 text-xs border-b border-border/60 last:border-0 pb-2 last:pb-0"
                          >
                            <span className="truncate font-medium text-forest">
                              {app.role}
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                app.tone === "olive"
                                  ? "bg-olive/15 text-olive"
                                  : app.tone === "ochre"
                                    ? "bg-ochre/25 text-forest"
                                    : app.tone === "copper"
                                      ? "bg-copper/15 text-copper-hover"
                                      : "bg-secondary text-forest"
                              }`}
                            >
                              {app.stage}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Animated rising activity bar chart */}
                    <div className="rounded-xl border border-border bg-card p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-forest">
                          Resume &amp; application activity
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <span className="size-2 rounded-sm bg-olive" />
                            Resumes
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="size-2 rounded-sm bg-copper" />
                            Apps
                          </span>
                        </div>
                      </div>

                      <div className="flex h-32 items-end justify-between gap-2 pt-2">
                        {ACTIVITY_BARS.map((b, idx) => (
                          <div
                            key={b.day}
                            className="flex flex-1 flex-col items-center gap-1.5"
                          >
                            <div className="flex w-full items-end justify-center gap-1 h-24">
                              <motion.div
                                initial={{ height: 0 }}
                                whileInView={{ height: `${b.resumes * 22}%` }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{
                                  duration: 0.65,
                                  delay: idx * 0.06,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                whileHover={{ scaleY: 1.08 }}
                                className="w-2.5 origin-bottom rounded-t bg-olive"
                              />
                              <motion.div
                                initial={{ height: 0 }}
                                whileInView={{ height: `${Math.max(b.apps * 24, 8)}%` }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{
                                  duration: 0.65,
                                  delay: 0.08 + idx * 0.06,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                whileHover={{ scaleY: 1.08 }}
                                className="w-2.5 origin-bottom rounded-t bg-copper/85"
                              />
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              {b.day}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: AI Assistant Panel */}
                <div className="xl:col-span-4 rounded-xl border border-forest/15 bg-forest p-4 text-cream flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-sidebar-border pb-3">
                      <motion.span
                        animate={{ rotate: [0, 12, -12, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="flex size-8 items-center justify-center rounded-lg bg-ochre/20 text-ochre"
                      >
                        <Sparkles className="size-4" />
                      </motion.span>
                      <div>
                        <p className="text-sm font-semibold text-cream flex items-center gap-1.5">
                          AI Assistant
                          <span className="size-1.5 rounded-full bg-ochre animate-pulse" />
                        </p>
                        <p className="text-[10px] text-cream/65">
                          Grounded in your verified profile
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="rounded-lg bg-sidebar-accent border border-sidebar-border p-3 space-y-1">
                        <p className="font-medium text-ochre">
                          Next recommended action
                        </p>
                        <p className="text-cream/85 leading-relaxed">
                          Add one quantified project bullet involving REST APIs
                          before tailoring for Northstar Labs.
                        </p>
                      </div>

                      <div className="rounded-lg bg-sidebar-accent/70 border border-sidebar-border p-3 space-y-1.5">
                        <p className="flex items-center gap-1.5 font-medium text-cream">
                          <CheckCircle2 className="size-3.5 text-ochre" />
                          Truthfulness check passed
                        </p>
                        <p className="text-cream/70 leading-relaxed">
                          No unverified skills or invented metrics detected in
                          your tailored resume draft.
                        </p>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ x: 2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-between rounded-lg bg-copper px-3.5 py-2.5 text-xs font-medium text-cream cursor-pointer"
                  >
                    <span>Open review queue</span>
                    <ArrowUpRight className="size-4" />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
