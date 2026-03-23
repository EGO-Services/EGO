"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface ShimmerTextProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  repeatDelay?: number;
  baseGradient?: string;
}

export function ShimmerText({
  children,
  className,
  duration = 2.2,
  delay = 1.5,
  repeatDelay = 2.5,
  baseGradient,
}: ShimmerTextProps) {
  const base = baseGradient ?? 'var(--text-primary)'

  return (
    <div className={cn("relative inline-block", className)}>

      <span
        aria-hidden="false"
        style={{
          display: 'block',
          background: base,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
        }}
      >
        {children}
      </span>

      <motion.span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'block',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '40% 100%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          pointerEvents: 'none',
          backgroundImage: `linear-gradient(
            to right,
            transparent 0%,
            rgba(255, 255, 255, 0.0) 20%,
            rgba(255, 255, 255, 0.55) 50%,
            rgba(255, 255, 255, 0.0) 80%,
            transparent 100%
          )`,
        }}
        initial={{ backgroundPositionX: '200%' }}
        animate={{ backgroundPositionX: ['-100%', '200%'] }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          repeatDelay,
          ease: 'linear',
        }}
      >
        {children}
      </motion.span>

    </div>
  )
}

export default ShimmerText;