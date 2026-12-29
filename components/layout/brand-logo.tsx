import { cn } from "@/lib/utils";

interface BrandLogoProps {
  tone?: "light" | "dark";
  showAiSuffix?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "light",
  showAiSuffix = true,
  className,
}: BrandLogoProps) {
  const isLight = tone === "light";
  const textColor = isLight ? "text-white" : "text-black";
  const subColor = isLight ? "text-white/70" : "text-neutral-600";
  const ringBg = isLight
    ? "bg-white border-white/20 text-black"
    : "bg-black border-black/15 text-white";

  return (
    <span
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-[10px] border shadow-xs",
          ringBg
        )}
      >
        {/* Minimal compass ring + ascending flight-path motif */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-5"
        >
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.4"
            strokeDasharray="2 2"
          />
          <path
            d="M6.5 13.8L17.5 6.8L13.6 17.8L11.2 12.8L6.5 13.8Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="flex items-baseline gap-1 leading-none">
        <span
          className={cn("text-[17px] font-semibold tracking-tight", textColor)}
        >
          JobPilot
        </span>
        {showAiSuffix && (
          <span className={cn("text-xs font-semibold tracking-wide", subColor)}>
            AI
          </span>
        )}
      </span>
    </span>
  );
}
