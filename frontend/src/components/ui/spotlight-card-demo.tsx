import React from "react";
import { GlowCard } from "@/components/ui/spotlight-card";

export function Default() {
  return (
    <div className="w-full min-h-[24rem] bg-[#F7F4EA] p-8 flex flex-wrap items-center justify-center gap-8">
      <GlowCard glowColor="green" className="p-6 flex items-end">
        <span className="font-bold text-[#173F35]">Fresh Green Spotlight</span>
      </GlowCard>
      <GlowCard glowColor="orange" className="p-6 flex items-end">
        <span className="font-bold text-[#173F35]">Warm Orange Spotlight</span>
      </GlowCard>
      <GlowCard glowColor="green" className="p-6 flex items-end">
        <span className="font-bold text-[#173F35]">AB Super Market White Card</span>
      </GlowCard>
    </div>
  );
}
