import React from "react";
import { ShinyButton } from "@/components/ui/shiny-button";

export default function DemoOne() {
  return (
    <div className="min-h-[20rem] bg-[#F7F4EA] flex flex-wrap items-center justify-center gap-6 p-8">
      <ShinyButton onClick={() => alert("Visit AB Super Market clicked!")}>
        Visit Our Store
      </ShinyButton>
      <ShinyButton variant="orange" onClick={() => alert("Explore Departments clicked!")}>
        Explore Departments
      </ShinyButton>
    </div>
  );
}
