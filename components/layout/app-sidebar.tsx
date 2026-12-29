"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/layout/brand-logo";
import {
  APP_NAV_ITEMS,
  type LayoutUser,
} from "@/components/layout/nav-config";

interface SidebarContentProps {
  user?: LayoutUser | null;
  onNavigate?: () => void;
  className?: string;
}

const PLAN_LABELS: Record<NonNullable<LayoutUser["plan"]>, string> = {
  FREE: "Free Plan",
  PRO: "Pro Plan",
  PREMIUM: "Premium Plan",
};

export function SidebarContent({
  user,
  onNavigate,
  className,
}: SidebarContentProps) {
  const pathname = usePathname();
  const plan = user?.plan ?? "FREE";

  return (
    <div
      className={cn(
        "flex h-full flex-col bg-sidebar text-sidebar-foreground",
        className
      )}
    >
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center px-5 border-b border-sidebar-border">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre rounded-lg"
        >
          <BrandLogo tone="light" />
        </Link>
      </div>

      {/* Primary navigation */}
      <nav
        aria-label="Main navigation"
        className="flex-1 overflow-y-auto px-3 py-5 space-y-1"
      >
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-cream/55">
          Workspace
        </p>
        {APP_NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre",
                isActive
                  ? "bg-olive text-cream shadow-xs"
                  : "text-cream/80 hover:bg-sidebar-accent hover:text-cream"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-ochre"
                />
              )}
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-colors",
                  isActive
                    ? "text-ochre"
                    : "text-cream/65 group-hover:text-ochre"
                )}
              />
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <Badge
                  variant="ochre"
                  className="ml-auto bg-ochre/20 text-ochre border-ochre/40 text-[10px] px-1.5 py-0"
                >
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Subtle footer plan / profile card */}
      <div className="shrink-0 p-3 border-t border-sidebar-border">
        <Link
          href="/billing"
          onClick={onNavigate}
          className="group flex flex-col gap-1.5 rounded-xl bg-sidebar-accent/80 border border-sidebar-border px-3.5 py-3 transition-colors hover:border-ochre/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ochre">
              {PLAN_LABELS[plan]}
            </span>
            <ArrowUpRight className="size-3.5 text-cream/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ochre" />
          </div>
          <p className="text-[11px] leading-relaxed text-cream/70">
            {plan === "FREE"
              ? "Manage usage limits and explore upgrade plans."
              : "View usage limits and billing history."}
          </p>
        </Link>
      </div>
    </div>
  );
}

interface AppSidebarProps {
  user?: LayoutUser | null;
  className?: string;
}

export function AppSidebar({ user, className }: AppSidebarProps) {
  return (
    <aside
      className={cn(
        "hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-sidebar-border sticky top-0 h-screen",
        className
      )}
    >
      <SidebarContent user={user} />
    </aside>
  );
}
