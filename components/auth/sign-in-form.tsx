"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { SignInSchema } from "@/lib/validation/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {}
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    const parsed = SignInSchema.safeParse({ email, password, rememberMe });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setError("Please fix the highlighted fields.");
      return;
    }

    setIsPending(true);
    try {
      const { error: authError } = await authClient.signIn.email({
        email: parsed.data.email.toLowerCase(),
        password: parsed.data.password,
        rememberMe: parsed.data.rememberMe,
      });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
        return;
      }

      // Check onboarding status via REST API to route cleanly
      let target = "/dashboard";
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const json = (await res.json()) as {
            ok: boolean;
            data?: { onboardingCompleted?: boolean };
          };
          if (json.ok && !json.data?.onboardingCompleted) {
            target = "/onboarding";
          }
        }
      } catch {
        // Default to /dashboard if profile check is briefly unavailable
      }

      toast.success("Welcome back to JobPilot.");
      router.push(target);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <Alert
          variant="default"
          className="border-black bg-neutral-100 text-black [&>svg]:text-black"
        >
          <AlertCircle />
          <AlertDescription className="text-neutral-800">
            {error}
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-1.5">
        <Label
          htmlFor="signin-email"
          className="text-xs font-semibold text-neutral-900"
        >
          Email address
        </Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <Input
            id="signin-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isPending}
            aria-invalid={Boolean(fieldErrors.email)}
            className="h-11 rounded-xl pl-10 bg-neutral-50 border-neutral-200 text-black placeholder:text-neutral-400 focus-visible:bg-white focus-visible:border-black focus-visible:ring-black/15"
            required
          />
        </div>
        {fieldErrors.email && (
          <p className="text-xs text-neutral-900 font-medium">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="signin-password"
          className="text-xs font-semibold text-neutral-900"
        >
          Password
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <Input
            id="signin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isPending}
            aria-invalid={Boolean(fieldErrors.password)}
            className="h-11 rounded-xl pl-10 pr-10 bg-neutral-50 border-neutral-200 text-black placeholder:text-neutral-400 focus-visible:bg-white focus-visible:border-black focus-visible:ring-black/15"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>
        {fieldErrors.password && (
          <p className="text-xs text-neutral-900 font-medium">
            {fieldErrors.password}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2.5 pt-1">
        <Checkbox
          id="signin-remember"
          checked={rememberMe}
          onCheckedChange={(checked) => setRememberMe(checked === true)}
          disabled={isPending}
          className="border-neutral-300 data-[state=checked]:bg-black data-[state=checked]:border-black data-[state=checked]:text-white focus-visible:ring-black/20"
        />
        <Label
          htmlFor="signin-remember"
          className="text-xs font-normal text-neutral-600 cursor-pointer"
        >
          Keep me signed in on this device
        </Label>
      </div>

      <Button
        type="submit"
        size="lg"
        className="group relative h-11 w-full rounded-xl mt-2 bg-black text-white hover:bg-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.14)]"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </Button>
    </form>
  );
}
