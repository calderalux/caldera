"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { HeroBackground } from "./HeroBackground";
import { HeroOverlay } from "./HeroOverlay";
import { HeroContent } from "./HeroContent";
import { HeroHeadline } from "./HeroHeadline";
import { HeroCTA } from "./HeroCTA";
import { TrustIndicators } from "./TrustIndicators";

const heroSectionVariants = cva("relative w-full overflow-hidden", {
  variants: {
    size: {
      sm: "min-h-[500px]",
      md: "min-h-[600px]", 
      lg: "min-h-[700px]",
      xl: "min-h-[800px]",
      full: "h-screen",
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

export interface HeroSectionProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof heroSectionVariants> {
  backgroundImage?: string;
  backgroundAlt?: string;
  title: string;
  subtitle: string;
  highlight?: string;
  primaryCTA?: string;
  onPrimaryClick?: () => void;
  secondaryCTA?: string;
  onSecondaryClick?: () => void;
  showVideoButton?: boolean;
  align?: "left" | "center" | "right";
  showTrustIndicators?: boolean;
  showStats?: boolean;
  showBadges?: boolean;
  overlayVariant?: "default" | "dark" | "light" | "gradient";
  overlayOpacity?: 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;
}

export const HeroSection = React.forwardRef<HTMLDivElement, HeroSectionProps>(
  (
    {
      className,
      size,
      backgroundImage,
      backgroundAlt,
      title,
      subtitle,
      highlight,
      primaryCTA,
      onPrimaryClick,
      secondaryCTA,
      onSecondaryClick,
      showVideoButton,
      align = "center",
      showTrustIndicators,
      showStats,
      showBadges,
      overlayVariant = "gradient",
      overlayOpacity = 40,
      ...props
    },
    ref
  ) => {
    return (
      <section ref={ref} className={cn(heroSectionVariants({ size, className }))} {...props}>
        <HeroBackground imageUrl={backgroundImage} alt={backgroundAlt}>
          <HeroOverlay variant={overlayVariant} opacity={overlayOpacity} />
        </HeroBackground>

        <HeroContent align={align}>
          <HeroHeadline 
            title={title} 
            subtitle={subtitle} 
            highlight={highlight} 
            align={align} 
          />
          
          {primaryCTA && (
            <HeroCTA
              primaryText={primaryCTA}
              onPrimaryClick={onPrimaryClick}
              secondaryText={secondaryCTA}
              onSecondaryClick={onSecondaryClick}
              showVideoButton={showVideoButton}
              align={align}
            />
          )}
          
          {showTrustIndicators && (
            <TrustIndicators 
              showBadges={showBadges} 
              showStats={showStats} 
              align={align} 
            />
          )}
        </HeroContent>
      </section>
    );
  }
);
HeroSection.displayName = "HeroSection";
