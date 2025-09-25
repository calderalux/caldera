"use client";
import Link from "next/link";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function Logo({ className, size = "md", showText = true }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10", 
    lg: "w-12 h-12"
  };

  const textSizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl"
  };

  return (
    <Link href="/" className={cn("flex items-center gap-3 group", className)}>
      <div className={cn(
        "bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200",
        sizeClasses[size]
      )}>
        <Globe className={cn(
          "text-white",
          size === "sm" ? "h-4 w-4" : size === "md" ? "h-6 w-6" : "h-8 w-8"
        )} />
      </div>
      {showText && (
        <span className={cn(
          "font-heading font-bold bg-gradient-primary bg-clip-text text-transparent",
          textSizeClasses[size]
        )}>
          Expajo
        </span>
      )}
    </Link>
  );
}
