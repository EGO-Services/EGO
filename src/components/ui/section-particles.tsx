"use client";
import { Particles } from "./particles";

export function SectionParticles() {
  return (
    <Particles
      className="absolute inset-0"
      quantity={60}
      ease={60}
      staticity={50}
      color="#F4F0F1"
      size={0.4}
      refresh={false}
    />
  );
}