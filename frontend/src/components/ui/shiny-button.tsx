"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ShinyButtonProps {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "orange";
}

export function ShinyButton({
  children,
  onClick,
  className = "",
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  variant = "primary",
}: ShinyButtonProps) {
  const variantClass = variant === "secondary" ? "shiny-cta-secondary" : "";

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={cn("shiny-cta", variantClass, className)}
      >
        <span className="inline-flex items-center justify-center gap-2 relative z-10">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "shiny-cta",
        variantClass,
        disabled && "opacity-60 cursor-not-allowed pointer-events-none",
        className
      )}
    >
      <span className="inline-flex items-center justify-center gap-2 relative z-10">
        {children}
      </span>
    </button>
  );
}
