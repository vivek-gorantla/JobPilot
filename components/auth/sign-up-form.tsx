"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { SignUpSchema } from "@/lib/validation/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

function getPasswordStrength(value: string): {
  score: number;
  label: string;
} {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;

  if (value.length === 0) return { score: 0, label: "" };
  if (score <= 1) return { score: 1, label: "Weak" };
  if (score === 2) return { score: 2, label: "Fair" };
  if (score === 3) return { score: 3, label: "Good" };
  return { score: 4, label: "Strong" };
}

export function SignUpForm() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {}
  );

  const strength = getPasswordStrength(password);
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    const parsed = SignUpSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });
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
      const { error: authError } = await authClient.signUp.email({
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        password: parsed.data.password,
      });

      if (authError) {
        setError(authError.message || "Could not create account.");
        return;
      }

      toast.success("Account created! Welcome to JobPilot.");
      router.push("/onboarding");
      router.refresh();
    } catch {
      setError("Unable to create account right now. Please try again.");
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
          htmlFor="signup-name"
          className="text-xs font-semibold text-neutral-900"
        >
          Full name
        </Label>
        <div className="relative">
          <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <Input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Aarav Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isPending}
            aria-invalid={Boolean(fieldErrors.name)}
            className="h-11 rounded-xl pl-10 bg-neutral-50 border-neutral-200 text-black placeholder:text-neutral-400 focus-visible:bg-white focus-visible:border-black focus-visible:ring-black/15"
            required
          />
        </div>
        {fieldErrors.name && (
          <p className="text-xs text-neutral-900 font-medium">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="signup-email"
          className="text-xs font-semibold text-neutral-900"
        >
          Email address
        </Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <Input
            id="signup-email"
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
          htmlFor="signup-password"
          className="text-xs font-semibold text-neutral-900"
        >
          Password
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <Input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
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

        {/* Monochrome password strength meter */}
        {password.length > 0 ? (
          <div className="flex items-center gap-2 pt-1">
            <div className="grid flex-1 grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((seg) => (
                <span
                  key={seg}
                  className={`h-1 rounded-full transition-colors ${
                    seg <= strength.score
                      ? strength.score <= 1
                        ? "bg-neutral-400"
                        : strength.score === 2
                          ? "bg-neutral-600"
                          : strength.score === 3
                            ? "bg-neutral-800"
                            : "bg-black"
                      : "bg-neutral-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-neutral-600 w-11 text-right">
              {strength.label}
            </span>
          </div>
        ) : null}

        {fieldErrors.password ? (
          <p className="text-xs text-neutral-900 font-medium">
            {fieldErrors.password}
          </p>
        ) : password.length === 0 ? (
          <p className="text-[11px] text-neutral-500">
            Use at least 8 characters with letters and numbers.
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="signup-confirm"
          className="text-xs font-semibold text-neutral-900"
        >
          Confirm password
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
          <Input
            id="signup-confirm"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isPending}
            aria-invalid={Boolean(fieldErrors.confirmPassword)}
            className="h-11 rounded-xl pl-10 pr-10 bg-neutral-50 border-neutral-200 text-black placeholder:text-neutral-400 focus-visible:bg-white focus-visible:border-black focus-visible:ring-black/15"
            required
          />
          {passwordsMatch && (
            <CheckCircle2 className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-black" />
          )}
        </div>
        {fieldErrors.confirmPassword && (
          <p className="text-xs text-neutral-900 font-medium">
            {fieldErrors.confirmPassword}
          </p>
        )}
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
            Creating account...
          </>
        ) : (
          <>
            Create account
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </Button>
    </form>
  );
}
