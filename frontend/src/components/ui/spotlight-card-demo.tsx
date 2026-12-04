import React from "react";
import { GlowCard } from "@/components/ui/spotlight-card";

export function Default() {
  return (
    <div className="w-full min-h-[24rem] bg-[#F3E4CC] p-8 flex flex-wrap items-center justify-center gap-8">
      <GlowCard variant="cream" glowColor="gold" className="p-6 flex items-end">
        <span className="font-bold text-[#0B1A4A]">Champagne Gold Spotlight</span>
      </GlowCard>
      <GlowCard variant="cream" glowColor="wine" className="p-6 flex items-end">
        <span className="font-bold text-[#0B1A4A]">Wine Red Spotlight</span>
      </GlowCard>
      <GlowCard variant="burgundy" glowColor="gold" className="p-6 flex items-end">
        <span className="font-bold text-[#FFF8ED]">AB Super Market Burgundy Card</span>
      </GlowCard>
    </div>
  );
}
