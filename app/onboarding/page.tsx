import { Suspense } from "react";
import type { Metadata } from "next";

import { requireServerSession } from "@/lib/auth-session";
import { getOnboardingData } from "@/modules/candidate/service";
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Onboarding",
};

async function OnboardingContent() {
  const session = await requireServerSession();
  const initialData = await getOnboardingData(session.user.id);

  return <OnboardingWizard initialData={initialData} />;
}

function OnboardingFallback() {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-[480px] w-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<OnboardingFallback />}>
      <OnboardingContent />
    </Suspense>
  );
}
