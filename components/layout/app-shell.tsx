import * as React from "react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar } from "@/components/layout/app-topbar";
import type { LayoutUser } from "@/components/layout/nav-config";

interface AppShellProps {
  title: string;
  subtitle?: string;
  user?: LayoutUser | null;
  actions?: React.ReactNode;
  onLogout?: () => void | Promise<void>;
  isLoggingOut?: boolean;
  children: React.ReactNode;
}

export function AppShell({
  title,
  subtitle,
  user,
  actions,
  onLogout,
  isLoggingOut,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar user={user} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar
          title={title}
          subtitle={subtitle}
          user={user}
          actions={actions}
          onLogout={onLogout}
          isLoggingOut={isLoggingOut}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
