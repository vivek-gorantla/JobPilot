"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Gauge,
  FileCheck2,
  Bot,
  KanbanSquare,
  ArrowUpRight,
} from "lucide-react";

interface Capability {
  number: string;
  label: string;
  detail: string;
  icon: typeof Compass;
  accentBg: string;
  accentText: string;
  glowBar: string;
  hoverBorder: string;
}

const CAPABILITIES: Capability[] = [
  {
    number: "01",
    label: "AI Job Discovery",
    detail: "Compliant live feeds",
    icon: Compass,
    accentBg: "bg-[#003049]",
    accentText: "text-[#669BBC]",
    glowBar: "bg-[#669BBC]",
    hoverBorder: "hover:border-[#669BBC]/60",
  },
  {
    number: "02",
    label: "Smart Matching",
    detail: "Skill & gap scoring",
    icon: Gauge,
    accentBg: "bg-[#C1121F]/20",
    accentText: "text-[#C1121F]",
    glowBar: "bg-[#C1121F]",
    hoverBorder: "hover:border-[#C1121F]/60",
  },
  {
    number: "03",
    label: "ATS Resume Studio",
    detail: "Zero-fabrication tailoring",
    icon: FileCheck2,
    accentBg: "bg-[#669BBC]/20",
    accentText: "text-[#669BBC]",
    glowBar: "bg-[#669BBC]",
    hoverBorder: "hover:border-[#669BBC]/60",
  },
  {
    number: "04",
    label: "Application Copilot",
    detail: "Human-approved fills",
    icon: Bot,
    accentBg: "bg-[#780000]/35",
    accentText: "text-[#FFFFFF]",
    glowBar: "bg-[#C1121F]",
    hoverBorder: "hover:border-[#C1121F]/55",
  },
  {
    number: "05",
    label: "Career Tracker",
    detail: "Pipeline to offer",
    icon: KanbanSquare,
    accentBg: "bg-[#003049]",
    accentText: "text-[#FFFFFF]",
    glowBar: "bg-[#669BBC]",
    hoverBorder: "hover:border-[#669BBC]/60",
  },
];

const TICKER_ITEMS = [
  "Verified Profiles",
  "PDF & DOCX Parsing",
  "ATS Single-Column Export",
  "Mandatory vs. Preferred Gaps",
  "Human-in-the-Loop Submit",
  "Private Resume Storage",
  "Zero Hallucinated Metrics",
  "Unified Kanban Pipeline",
];

export function CapabilityStrip() {
  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="Core capabilities"
      className="relative overflow-hidden bg-[#0A0A0A] text-white border-y border-white/10"
    >
      {/* Subtle architectural accent lines top & bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#669BBC]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 size-64 rounded-full bg-[#003049]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 size-64 rounded-full bg-[#780000]/28 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-9 pb-7 sm:px-8 sm:pt-11 sm:pb-8">
        {/* Micro header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#669BBC]">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C1121F] opacity-80" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#C1121F]" />
            </span>
            Five core modules · One connected workspace
          </div>
          <Link
            href="#features"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-white/60 transition-colors hover:text-white"
          >
            See how each works
            <ArrowUpRight className="size-3.5 text-[#669BBC]" />
          </Link>
        </div>

        {/* Interactive Capability Tiles */}
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 22,
                  delay: idx * 0.06,
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  href="#features"
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xs transition-all duration-300 hover:bg-white/[0.075] hover:shadow-[0_14px_30px_rgba(0,0,0,0.4)] ${item.hoverBorder}`}
                >
                  {/* Top row: Icon + Number */}
                  <div className="flex items-center justify-between gap-2">
                    <motion.span
                      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                      transition={{ duration: 0.35 }}
                      className={`flex size-9 items-center justify-center rounded-lg border border-white/10 ${item.accentBg} ${item.accentText} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="size-4" />
                    </motion.span>
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-white/35 transition-colors group-hover:text-white/75 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  {/* Text block */}
                  <div className="mt-4 space-y-1">
                    <p className="flex items-center justify-between gap-1 text-sm font-semibold tracking-tight text-white">
                      <span>{item.label}</span>
                      <ArrowUpRight className="size-3.5 text-white/0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#669BBC]" />
                    </p>
                    <p className="text-xs text-white/55 transition-colors group-hover:text-white/78">
                      {item.detail}
                    </p>
                  </div>

                  {/* Sliding bottom accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${item.glowBar}`}
                  />
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Seamless ambient kinetic ticker */}
      <div className="relative border-t border-white/10 bg-[#003049]/30 py-3 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0A0A0A] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0A0A0A] to-transparent"
        />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max items-center gap-8 will-change-transform"
        >
          {repeatedTicker.map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/65 whitespace-nowrap"
            >
              <span
                className={`size-1.5 rounded-full ${
                  idx % 2 === 0 ? "bg-[#C1121F]" : "bg-[#669BBC]"
                }`}
              />
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
