"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderCTAProps {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "lg" | "xl";
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

export function HeaderCTA({ 
  variant = "primary", 
  size = "lg", 
  className,
  children = "Start Planning",
  onClick
}: HeaderCTAProps) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={cn(
        "font-medium transition-all duration-200 hover:scale-105 hover:shadow-glow",
        className
      )}
    >
      {children}
    </Button>
  );
}
