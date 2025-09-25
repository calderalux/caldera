"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface HeroOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "dark" | "light" | "gradient";
  opacity?: number;
}

export const HeroOverlay = React.forwardRef<HTMLDivElement, HeroOverlayProps>(
  ({ className, variant = "default", opacity = 0.6, ...props }, ref) => {
    const overlayVariants = {
      default: "bg-gradient-to-br from-black/40 via-black/20 to-transparent",
      dark: "bg-black/60",
      light: "bg-white/20",
      gradient: "bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "absolute inset-0 w-full h-full",
          overlayVariants[variant],
          className
        )}
        style={{ opacity }}
        {...props}
      />
    );
  }
);
HeroOverlay.displayName = "HeroOverlay";
