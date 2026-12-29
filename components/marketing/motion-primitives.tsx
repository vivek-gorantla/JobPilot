"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Deterministic Spark Particles (SSR & hydration safe — zero Math.random())  */
/* -------------------------------------------------------------------------- */
interface SparkSpec {
  id: number;
  x: string;
  y: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
  kind: "star" | "dot";
}

const LIGHT_SPARKS: SparkSpec[] = [
  { id: 1, x: "8%", y: "18%", size: 12, delay: 0, duration: 2.8, color: "#669BBC", kind: "star" },
  { id: 2, x: "18%", y: "72%", size: 8, delay: 0.7, duration: 3.4, color: "#C1121F", kind: "dot" },
  { id: 3, x: "32%", y: "12%", size: 10, delay: 1.3, duration: 3.1, color: "#003049", kind: "star" },
  { id: 4, x: "48%", y: "24%", size: 7, delay: 0.4, duration: 2.9, color: "#669BBC", kind: "dot" },
  { id: 5, x: "64%", y: "10%", size: 13, delay: 1.1, duration: 3.6, color: "#C1121F", kind: "star" },
  { id: 6, x: "78%", y: "22%", size: 9, delay: 0.2, duration: 2.7, color: "#669BBC", kind: "dot" },
  { id: 7, x: "90%", y: "16%", size: 14, delay: 0.9, duration: 3.3, color: "#780000", kind: "star" },
  { id: 8, x: "88%", y: "76%", size: 10, delay: 1.5, duration: 3.0, color: "#003049", kind: "star" },
  { id: 9, x: "42%", y: "84%", size: 8, delay: 0.6, duration: 3.5, color: "#669BBC", kind: "dot" },
  { id: 10, x: "95%", y: "48%", size: 7, delay: 1.8, duration: 2.6, color: "#C1121F", kind: "dot" },
  { id: 11, x: "4%", y: "52%", size: 9, delay: 1.0, duration: 3.2, color: "#003049", kind: "star" },
  { id: 12, x: "55%", y: "88%", size: 11, delay: 0.3, duration: 3.4, color: "#669BBC", kind: "star" },
];

const DARK_SPARKS: SparkSpec[] = LIGHT_SPARKS.map((s) => ({
  ...s,
  color: s.id % 3 === 0 ? "#FFFFFF" : s.id % 2 === 0 ? "#C1121F" : "#669BBC",
}));

export function SparkField({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const sparks = tone === "dark" ? DARK_SPARKS : LIGHT_SPARKS;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {sparks.map((spark) => (
        <motion.span
          key={spark.id}
          initial={{ opacity: 0, scale: 0.4, y: 0 }}
          animate={{
            opacity: [0, 0.95, 0.25, 0.9, 0],
            scale: [0.4, 1.25, 0.85, 1.15, 0.4],
            y: [0, -14, -22, -32, -40],
            rotate: spark.kind === "star" ? [0, 45, 90] : 0,
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: spark.x,
            top: spark.y,
            width: spark.size,
            height: spark.size,
            color: spark.color,
          }}
          className="absolute flex items-center justify-center"
        >
          {spark.kind === "star" ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: spark.size * 0.65,
                height: spark.size * 0.65,
                backgroundColor: spark.color,
                boxShadow: `0 0 10px ${spark.color}`,
              }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Top scroll progress bar                                                    */
/* -------------------------------------------------------------------------- */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-olive via-ochre to-copper"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* JumpingText: bouncy entrance + playful individual letter hop on hover      */
/* -------------------------------------------------------------------------- */
interface JumpingTextProps {
  text: string;
  className?: string;
  delay?: number;
  continuousWave?: boolean;
}

export function JumpingText({
  text,
  className,
  delay = 0.25,
  continuousWave = false,
}: JumpingTextProps) {
  const characters = Array.from(text);

  return (
    <span className={cn("inline-flex flex-wrap items-baseline", className)} aria-label={text}>
      {characters.map((char, idx) => {
        if (char === " ") {
          return (
            <span key={`space-${idx}`} aria-hidden="true" className="inline-block w-[0.26em]">
              {" "}
            </span>
          );
        }

        return (
          <motion.span
            key={`${char}-${idx}`}
            aria-hidden="true"
            initial={{ opacity: 0, y: 24, scale: 0.75 }}
            animate={
              continuousWave
                ? {
                    opacity: 1,
                    y: [0, -6, 0],
                    scale: 1,
                  }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              continuousWave
                ? {
                    opacity: { duration: 0.35, delay: delay + idx * 0.035 },
                    scale: { type: "spring", stiffness: 360, damping: 18, delay: delay + idx * 0.035 },
                    y: {
                      duration: 2.2,
                      delay: delay + idx * 0.08,
                      repeat: Infinity,
                      repeatDelay: 2.8,
                      ease: "easeInOut",
                    },
                  }
                : {
                    type: "spring",
                    stiffness: 420,
                    damping: 16,
                    delay: delay + idx * 0.035,
                  }
            }
            whileHover={{
              y: -10,
              rotate: idx % 2 === 0 ? -5 : 5,
              scale: 1.12,
              transition: { type: "spring", stiffness: 500, damping: 12 },
            }}
            className="inline-block cursor-default will-change-transform"
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Animated Number Counter (triggers on scroll into view)                     */
/* -------------------------------------------------------------------------- */
export function AnimatedCounter({
  target,
  suffix = "",
  className,
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let frameId = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Floating ambient levitation wrapper                                        */
/* -------------------------------------------------------------------------- */
export function FloatingCard({
  children,
  amplitude = 8,
  duration = 5.2,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      animate={{ y: [-amplitude / 2, amplitude / 2, -amplitude / 2] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ y: -6, scale: 1.025, transition: { type: "spring", stiffness: 360, damping: 18 } }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Subtle interactive 3D tilt + warm ochre spotlight on pointer hover         */
/* -------------------------------------------------------------------------- */
export function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), {
    stiffness: 220,
    damping: 22,
  });
  const spotlightX = useTransform(mouseX, (v) => `${v * 100}%`);
  const spotlightY = useTransform(mouseY, (v) => `${v * 100}%`);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn("group relative will-change-transform", className)}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([x, y]) =>
              `radial-gradient(360px circle at ${x} ${y}, rgba(102, 155, 188, 0.16), transparent 65%)`
          ),
        }}
      />
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Shimmer & corner spark wrapper for primary CTAs                            */
/* -------------------------------------------------------------------------- */
export function SparkCta({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      className={cn("group relative inline-flex", className)}
    >
      {/* Corner twinkle spark on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 text-ochre opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-45"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 text-copper opacity-0 scale-50 transition-all duration-300 delay-75 group-hover:opacity-100 group-hover:scale-100 group-hover:-rotate-12"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-3">
          <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
        </svg>
      </span>
      {children}
    </motion.div>
  );
}
