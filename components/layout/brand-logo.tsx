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
  const textColor = tone === "light" ? "text-cream" : "text-forest";
  const subColor = tone === "light" ? "text-ochre" : "text-copper";
  const ringBg =
    tone === "light"
      ? "bg-olive/90 border-ochre/40"
      : "bg-forest border-forest/15";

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
            stroke="#DDA15E"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeDasharray="2 2"
          />
          <path
            d="M6.5 13.8L17.5 6.8L13.6 17.8L11.2 12.8L6.5 13.8Z"
            fill="#FEFAE0"
          />
          <path
            d="M11.2 12.8L17.5 6.8"
            stroke="#DDA15E"
            strokeWidth="1.4"
            strokeLinecap="round"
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
