import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Briefcase,
  UserCheck,
  AlertCircle,
} from "lucide-react";

import { requireServerSession } from "@/lib/auth-session";
import { prisma } from "@/lib/db/prisma";
import { getOnboardingData } from "@/modules/candidate/service";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Dashboard",
};

async function DashboardContent() {
  const session = await requireServerSession();

  const [onboarding, subscription, resumeCount, applicationCount] =
    await Promise.all([
      getOnboardingData(session.user.id),
      prisma.subscription.findUnique({
        where: { userId: session.user.id },
        select: { plan: true, status: true },
      }),
      prisma.resume.count({
        where: { userId: session.user.id },
      }),
      prisma.application.count({
        where: { userId: session.user.id },
      }),
    ]);

  const completionScore = onboarding.completionScore;
  const plan = subscription?.plan ?? "FREE";

  return (
    <DashboardShell
      title="Overview"
      subtitle={`Welcome back, ${session.user.name}.`}
      user={{
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
        plan,
      }}
    >
      <div className="space-y-6">
        <Card className="border-border bg-card">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <CardTitle className="text-xl font-bold text-foreground">
                  {onboarding.onboardingCompleted
                    ? "Your candidate profile is ready"
                    : "Complete your candidate profile"}
                </CardTitle>
                <CardDescription>
                  Signed in as {session.user.email}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="olive" className="gap-1.5">
                  <CheckCircle2 className="size-3.5" />
                  {plan} Plan
                </Badge>
                <Button asChild variant="forest" size="sm">
                  <Link href="/onboarding">
                    {onboarding.onboardingCompleted
                      ? "Edit profile"
                      : "Continue onboarding"}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-muted-foreground">Profile completion</span>
                <span className="font-bold text-foreground tabular-nums">
                  {completionScore}%
                </span>
              </div>
              <Progress value={completionScore} />
            </div>

            {onboarding.missingItems.length > 0 && (
              <div className="rounded-xl border border-border bg-secondary/60 p-4 space-y-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <AlertCircle className="size-3.5 text-sky" />
                  Suggested next steps
                </p>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {onboarding.missingItems.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="text-xs text-muted-foreground flex items-center gap-2"
                    >
                      <span className="size-1 rounded-full bg-scarlet shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription>Profile Completion</CardDescription>
              <UserCheck className="size-4 text-navy" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {completionScore}%
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {onboarding.skills.length} skills · {onboarding.projects.length} projects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription>Uploaded Resumes</CardDescription>
              <FileText className="size-4 text-scarlet" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {resumeCount}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Private Supabase storage next.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription>Tracked Applications</CardDescription>
              <Briefcase className="size-4 text-sky" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {applicationCount}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Real records from your database.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}

function DashboardFallback() {
  return (
    <div className="min-h-screen bg-background p-6 space-y-4">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-32 w-full rounded-xl" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  );
}
