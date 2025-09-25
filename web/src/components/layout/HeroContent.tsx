"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface HeroContentProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "left" | "center" | "right";
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

export const HeroContent = React.forwardRef<HTMLDivElement, HeroContentProps>(
  ({ 
    className, 
    align = "center", 
    maxWidth = "2xl",
    children, 
    ...props 
  }, ref) => {
    const alignmentClasses = {
      left: "text-left items-start",
      center: "text-center items-center",
      right: "text-right items-end",
    };

    const maxWidthClasses = {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      "2xl": "max-w-2xl",
      full: "max-w-full",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative z-10 flex flex-col justify-center min-h-screen px-4 sm:px-6 lg:px-8",
          alignmentClasses[align],
          maxWidthClasses[maxWidth],
          className
        )}
        {...props}
      >
        <div className="w-full">
          {children}
        </div>
      </div>
    );
  }
);
HeroContent.displayName = "HeroContent";
