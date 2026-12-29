"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Gauge,
  FileCheck2,
  Bot,
  KanbanSquare,
} from "lucide-react";

const CAPABILITIES = [
  { label: "AI Job Discovery", icon: Compass },
  { label: "Smart Matching", icon: Gauge },
  { label: "ATS Resume Studio", icon: FileCheck2 },
  { label: "Application Copilot", icon: Bot },
  { label: "Career Tracker", icon: KanbanSquare },
];

export function CapabilityStrip() {
  return (
    <section
      aria-label="Core capabilities"
      className="relative overflow-hidden border-y border-border bg-card/85"
    >
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-0">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 20,
                  delay: idx * 0.07,
                }}
                whileHover={{ y: -3 }}
                className="group flex items-center justify-center lg:justify-start cursor-default"
              >
                <div className="flex items-center gap-2.5 text-forest/85 transition-colors group-hover:text-forest">
                  <motion.span
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.12 }}
                    transition={{ duration: 0.4 }}
                    className="flex size-8 items-center justify-center rounded-lg bg-secondary border border-border/80 text-olive transition-colors group-hover:bg-olive group-hover:text-cream group-hover:border-olive"
                  >
                    <Icon className="size-4" />
                  </motion.span>
                  <span className="text-sm font-medium tracking-tight">
                    {item.label}
                  </span>
                </div>
                {idx < CAPABILITIES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block ml-10 h-5 w-px bg-border"
                  />
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
