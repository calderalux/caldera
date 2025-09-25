"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const heroCTAVariants = cva("flex gap-4", {
  variants: {
    align: {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
    },
  },
  defaultVariants: {
    align: "center",
  },
});

export interface HeroCTAProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof heroCTAVariants> {
  primaryText?: string;
  onPrimaryClick?: () => void;
  secondaryText?: string;
  onSecondaryClick?: () => void;
  showVideoButton?: boolean;
}

export const HeroCTA = React.forwardRef<HTMLDivElement, HeroCTAProps>(
  (
    {
      className,
      align,
      primaryText,
      onPrimaryClick,
      secondaryText,
      onSecondaryClick,
      showVideoButton,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(heroCTAVariants({ align, className }))}
      {...props}
    >
      {primaryText && (
        <Button 
          size="xl" 
          onClick={onPrimaryClick}
          className="px-8 py-4 text-lg font-semibold rounded-pill bg-gradient-primary hover:shadow-glow transition-all duration-300 hover:scale-105 active:scale-95"
        >
          {primaryText}
        </Button>
      )}
      
      {secondaryText && (
        <Button 
          variant="outline" 
          size="xl" 
          onClick={onSecondaryClick}
          className="px-8 py-4 text-lg font-semibold rounded-pill border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300"
        >
          {secondaryText}
        </Button>
      )}
      
      {showVideoButton && (
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onSecondaryClick}
          className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/30 text-white hover:scale-110 transition-all duration-300"
        >
          <Play className="h-6 w-6" />
          <span className="sr-only">Watch video</span>
        </Button>
      )}
    </div>
  )
);
HeroCTA.displayName = "HeroCTA";
