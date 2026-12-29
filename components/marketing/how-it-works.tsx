"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Build your profile",
    description:
      "Add your skills, education, experience, and career preferences — or import them directly from an existing resume.",
  },
  {
    number: "02",
    title: "Discover opportunities",
    description:
      "Surface relevant jobs from compliant sources and see transparent match scores before you invest time.",
  },
  {
    number: "03",
    title: "Prepare your application",
    description:
      "Generate a tailored, ATS-friendly resume, concise cover letter, and grounded application responses.",
  },
  {
    number: "04",
    title: "Apply and track",
    description:
      "Review and approve every submission, then monitor interviews, follow-ups, and offers in one pipeline.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border bg-secondary/45 py-20 sm:py-24 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center mb-14 sm:mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-olive">
            How JobPilot works
          </p>
          <h2 className="text-4xl font-black tracking-[-0.045em] leading-[1.03] text-forest sm:text-5xl">
            From scattered tabs to a focused rhythm.
          </h2>
        </div>

        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Animated connecting line drawing across desktop */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block origin-left absolute top-6 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-olive via-ochre to-copper"
          />

          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: idx * 0.14,
              }}
              className="group relative flex flex-col items-start lg:items-center lg:text-center"
            >
              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.12,
                  rotate: idx % 2 === 0 ? -6 : 6,
                  transition: { type: "spring", stiffness: 420, damping: 14 },
                }}
                className={`relative z-10 flex size-12 items-center justify-center rounded-full border-2 font-mono text-sm font-semibold tabular-nums shadow-md cursor-default ${
                  idx === 0
                    ? "bg-forest border-forest text-cream"
                    : idx === 1
                      ? "bg-olive border-olive text-cream"
                      : idx === 2
                        ? "bg-ochre border-ochre text-forest"
                        : "bg-copper border-copper text-cream"
                }`}
              >
                {step.number}
              </motion.div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-forest transition-colors group-hover:text-copper">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest/75 max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
