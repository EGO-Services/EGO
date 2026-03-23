import React from "react";

interface ShineBorderProps {
  borderRadius?: number;
  borderWidth?: number;
  duration?: number;
  color?: string[];
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function ShineBorder({
  borderRadius = 8,
  borderWidth = 1,
  duration = 6,
  color = ["#A11", "#A11"],
  className,
  style,
  children,
}: ShineBorderProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: borderRadius,
        padding: borderWidth,
        background: `linear-gradient(${color.join(", ")})`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: borderRadius - borderWidth,
          background: "var(--bg-base)",
          width: "100%",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: borderRadius,
          background: `conic-gradient(from var(--from) at var(--x) var(--y), transparent 0deg, rgba(255,255,255,0.3) 10deg, transparent 20deg)`,
          animation: `shine ${duration}s infinite linear`,
        }}
      />
    </div>
  );
}
