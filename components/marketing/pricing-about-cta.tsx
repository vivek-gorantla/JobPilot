"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, Compass, Layers } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SparkField, SparkCta, JumpingText } from "@/components/marketing/motion-primitives";

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Everything you need to organize your profile and get started.",
    features: [
      "Candidate profile & onboarding",
      "Resume upload & structured review",
      "Limited job discoveries per cycle",
      "2 AI-tailored resumes / month",
      "Basic application tracker",
    ],
    cta: "Start free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹299",
    period: "/month",
    description: "Built for active internship and entry-level job hunts.",
    features: [
      "Higher job discovery limits",
      "30 AI-tailored resumes / month",
      "Personalized AI cover letters",
      "Detailed compatibility analysis",
      "Application assistance & review gates",
    ],
    cta: "Get started with Pro",
    href: "/signup",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "₹599",
    period: "/month",
    description: "Maximum AI capacity and supported workflow automation.",
    features: [
      "Higher AI generation limits",
      "Expanded tailored resume volume",
      "Advanced matching insights",
      "Supported browser-assisted workflows",
      "Priority processing",
    ],
    cta: "Choose Premium",
    href: "/signup",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-t border-border bg-secondary/35 py-20 sm:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center mb-14 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-olive">
            Simple pricing
          </p>
          <h2 className="text-4xl font-black tracking-[-0.045em] leading-[1.03] text-forest sm:text-5xl">
            Accessible plans built for students &amp; job seekers.
          </h2>
          <p className="text-sm sm:text-base text-forest/75">
            Start free. Upgrade only when your search picks up momentum.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 320, damping: 20 },
              }}
              className={`relative flex flex-col rounded-2xl border p-7 transition-shadow ${
                plan.highlighted
                  ? "border-ochre/45 bg-forest text-cream shadow-[0_22px_54px_rgba(10,10,10,0.22)] overflow-hidden"
                  : "border-border bg-card text-forest shadow-[0_2px_10px_rgba(10,10,10,0.04)] hover:border-ochre/60 hover:shadow-[0_14px_34px_rgba(10,10,10,0.1)]"
              }`}
            >
              {plan.highlighted && <SparkField tone="dark" className="opacity-45" />}

              <div className="relative z-10 flex items-center justify-between">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.highlighted && (
                  <span className="rounded-full bg-ochre px-2.5 py-0.5 text-[11px] font-semibold text-forest shadow-xs">
                    Most popular
                  </span>
                )}
              </div>

              <div className="relative z-10 mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight tabular-nums">
                  {plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.highlighted ? "text-cream/70" : "text-muted-foreground"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <p
                className={`relative z-10 mt-3 text-sm leading-relaxed ${
                  plan.highlighted ? "text-cream/80" : "text-forest/75"
                }`}
              >
                {plan.description}
              </p>

              <ul className="relative z-10 mt-7 flex-1 space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                        plan.highlighted
                          ? "bg-olive text-ochre"
                          : "bg-olive/15 text-olive"
                      }`}
                    >
                      <Check className="size-3" />
                    </span>
                    <span
                      className={
                        plan.highlighted ? "text-cream/90" : "text-forest/85"
                      }
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-8">
                <Button
                  asChild
                  size="lg"
                  variant={plan.highlighted ? "ochre" : "forest"}
                  className="w-full"
                >
                  <Link href={plan.href}>
                    {plan.cta}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Prices shown in INR. Secure billing is processed server-side via
          Razorpay once live merchant credentials are configured.
        </p>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-copper">
              Why JobPilot
            </p>
            <h2 className="text-3xl font-black tracking-[-0.04em] text-forest sm:text-4xl lg:text-[3rem] leading-[1.03]">
              Built for substance, not spam applications.
            </h2>
            <p className="text-base leading-relaxed text-forest/78">
              Traditional job boards leave you juggling fifty open tabs,
              copy-pasting the same bio, and guessing whether a role even fits.
              JobPilot focuses on accuracy, honesty, and candidate control.
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Zero fabrication",
                text: "Your tailored resumes only use verified experience, dates, and skills from your actual profile.",
              },
              {
                icon: Compass,
                title: "Compliant sources",
                text: "Discover roles via official APIs, public feeds, and user-submitted links — never unauthorized scraping.",
              },
              {
                icon: Layers,
                title: "Human approval first",
                text: "No silent mass-applying. Review drafted answers and approve every submission yourself.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -6, transition: { type: "spring", stiffness: 360, damping: 18 } }}
                  className="rounded-2xl border border-border bg-card p-5 space-y-3 shadow-[0_2px_8px_rgba(10,10,10,0.04)] hover:border-olive/45 hover:shadow-[0_12px_28px_rgba(10,10,10,0.09)]"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-olive/12 text-olive">
                    <Icon className="size-4.5" />
                  </span>
                  <h3 className="text-sm font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="bg-cream pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-forest px-6 py-14 text-center text-cream sm:px-12 sm:py-20 shadow-[0_24px_60px_rgba(10,10,10,0.24)]">
          {/* Drifting golden ochre & cream sparks */}
          <SparkField tone="dark" />

          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-24 left-1/4 size-80 rounded-full bg-olive/35 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-24 right-1/4 size-80 rounded-full bg-ochre/20 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ochre">
              Your career. On autopilot.
            </p>
            <h2 className="text-4xl font-black tracking-[-0.045em] sm:text-5xl lg:text-[3.75rem] leading-[1.02]">
              Ready to run a{" "}
              <JumpingText
                text="sharper"
                className="text-ochre"
                delay={0.1}
                continuousWave
              />{" "}
              job search?
            </h2>
            <p className="text-sm sm:text-base text-cream/78 leading-relaxed">
              Create your profile once, upload your existing resume, and prepare
              tailored applications with clarity and confidence.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <SparkCta>
                <Button asChild variant="ochre" size="lg" className="h-12 px-7 shadow-lg">
                  <Link href="/signup">
                    Start your journey
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </SparkCta>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 px-6 border-cream/25 bg-transparent text-cream hover:bg-sidebar-accent hover:text-cream"
                >
                  <Link href="/login">Sign in</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
