import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";

const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Workflow",
    links: [
      { label: "Job Discovery", href: "#features" },
      { label: "ATS Resume Studio", href: "#features" },
      { label: "Application Copilot", href: "#features" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Get started", href: "/signup" },
      { label: "About", href: "#about" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-card/70">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex">
              <BrandLogo tone="dark" showAiSuffix={false} />
            </Link>
            <p className="text-sm font-medium text-forest">
              Your career. On autopilot.
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              Job discovery, transparent match scoring, tailored ATS resumes,
              and human-approved application management in one calm workspace.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title} className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                  {group.title}
                </p>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-forest"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© 2026 JobPilot. All rights reserved.</p>
          <p>Built for students, graduates, and modern engineering careers.</p>
        </div>
      </div>
    </footer>
  );
}
