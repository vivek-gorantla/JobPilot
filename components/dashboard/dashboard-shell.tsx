"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { AppShell } from "@/components/layout/app-shell";
import type { LayoutUser } from "@/components/layout/nav-config";

interface DashboardShellProps {
  title: string;
  subtitle?: string;
  user: LayoutUser;
  children: React.ReactNode;
}

export function DashboardShell({
  title,
  subtitle,
  user,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await authClient.signOut();
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <AppShell
      title={title}
      subtitle={subtitle}
      user={user}
      onLogout={handleLogout}
      isLoggingOut={isLoggingOut}
    >
      {children}
    </AppShell>
  );
}
