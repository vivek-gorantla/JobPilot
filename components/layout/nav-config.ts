import {
  LayoutDashboard,
  Briefcase,
  FileText,
  KanbanSquare,
  Sparkles,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const APP_NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Discover Jobs", href: "/jobs", icon: Briefcase },
  { label: "My Resumes", href: "/resumes", icon: FileText },
  { label: "Applications", href: "/applications", icon: KanbanSquare },
  { label: "AI Assistant", href: "/assistant", icon: Sparkles },
  { label: "Settings", href: "/settings", icon: Settings },
];

export interface LayoutUser {
  name: string;
  email: string;
  image?: string | null;
  plan?: "FREE" | "PRO" | "PREMIUM";
}

export function getUserInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "JP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
