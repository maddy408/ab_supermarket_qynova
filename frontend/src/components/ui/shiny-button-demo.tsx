import React from "react";
import { ShinyButton } from "@/components/ui/shiny-button";

export default function DemoOne() {
  return (
    <div className="min-h-[20rem] bg-[#F3E4CC] flex flex-wrap items-center justify-center gap-6 p-8">
      <ShinyButton onClick={() => alert("Visit AB Super Market clicked!")}>
        Visit Our Store
      </ShinyButton>
      <ShinyButton variant="secondary" onClick={() => alert("Explore Departments clicked!")}>
        Explore Departments
      </ShinyButton>
    </div>
  );
}
