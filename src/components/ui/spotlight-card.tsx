"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "red" | "white";
  customSize?: boolean;
}

export function GlowCard({
  children,
  className,
  glowColor = "red",
  customSize = false,
  style,
}: SpotlightCardProps & { style?: React.CSSProperties }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - card.left,
      y: e.clientY - card.top,
    });
  };

  const glowColorValue = glowColor === "red" ? "#C0004E" : "#FFFFFF";
  const glowOpacity = isHovered ? 0.15 : 0;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300",
        !customSize && "min-h-[280px]",
        className
      )}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl transition duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColorValue}${Math.round(glowOpacity * 255).toString(16).padStart(2, "0")}, transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}