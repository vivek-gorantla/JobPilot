"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  User as UserIcon,
  Settings,
  CreditCard,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SidebarContent } from "@/components/layout/app-sidebar";
import {
  getUserInitials,
  type LayoutUser,
} from "@/components/layout/nav-config";

interface AppTopbarProps {
  title: string;
  subtitle?: string;
  user?: LayoutUser | null;
  actions?: React.ReactNode;
  onLogout?: () => void | Promise<void>;
  isLoggingOut?: boolean;
  className?: string;
}

export function AppTopbar({
  title,
  subtitle,
  user,
  actions,
  onLogout,
  isLoggingOut = false,
  className,
}: AppTopbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const displayName = user?.name?.trim() || "Candidate";
  const displayEmail = user?.email?.trim() || "";
  const initials = getUserInitials(displayName);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur-sm sm:px-6",
        className
      )}
    >
      {/* Mobile drawer trigger */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="size-5 text-forest" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-64 p-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground [&>button]:text-cream [&>button]:hover:bg-sidebar-accent"
        >
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <SidebarContent
            user={user}
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Page heading */}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-semibold tracking-tight text-forest sm:text-lg">
          {title}
        </h1>
        {subtitle && (
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            {subtitle}
          </p>
        )}
      </div>

      {/* Right actions & profile menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        {actions}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-10 gap-2.5 rounded-full pl-1.5 pr-2.5 hover:bg-secondary"
              aria-label="Open profile menu"
            >
              <Avatar className="size-7 border-olive/30">
                {user?.image ? (
                  <AvatarImage src={user.image} alt={displayName} />
                ) : null}
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden max-w-32 truncate text-sm font-medium text-forest md:inline">
                {displayName}
              </span>
              <ChevronDown className="hidden size-3.5 text-muted-foreground md:inline" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="truncate text-sm font-medium leading-none text-forest">
                  {displayName}
                </p>
                {displayEmail && (
                  <p className="truncate text-xs leading-none text-muted-foreground">
                    {displayEmail}
                  </p>
                )}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <UserIcon />
                  <span>My Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/billing">
                  <CreditCard />
                  <span>Billing &amp; Plan</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              disabled={isLoggingOut || !onLogout}
              onSelect={() => {
                if (onLogout) void onLogout();
              }}
            >
              <LogOut />
              <span>{isLoggingOut ? "Signing out..." : "Log out"}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
