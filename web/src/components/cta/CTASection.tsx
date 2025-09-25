"use client";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { Button } from "@/components/ui/button";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const ctaSectionVariants = cva("py-20", {
  variants: {
    background: {
      white: "bg-white",
      gray: "bg-gray-50",
      primary: "bg-gradient-primary",
      hero: "bg-gradient-hero",
    },
    size: {
      sm: "py-12",
      md: "py-16",
      lg: "py-20",
      xl: "py-24",
    },
  },
  defaultVariants: {
    background: "white",
    size: "lg",
  },
});

export interface CTASectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof ctaSectionVariants> {
  title?: string;
  subtitle?: string;
  primaryAction?: {
    text: string;
    onClick?: () => void;
    href?: string;
  };
  secondaryAction?: {
    text: string;
    onClick?: () => void;
    href?: string;
  };
  showSecondaryAction?: boolean;
  align?: "left" | "center" | "right";
  variant?: "default" | "hero" | "minimal";
}

export const CTASection = React.forwardRef<HTMLElement, CTASectionProps>(
  ({
    className,
    background,
    size,
    title = "Ready to Create Your Own Story?",
    subtitle = "Join the thousands of satisfied travelers who have discovered the magic of Nigeria with us.",
    primaryAction = {
      text: "Start Planning Your Journey",
    },
    secondaryAction,
    showSecondaryAction = false,
    align = "center",
    variant = "default",
    ...props
  }, ref) => {
    const alignClasses = {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    };

    const isHero = variant === "hero" || background === "primary";
    const textColor = isHero ? "text-white" : "text-gray-900";
    const subtitleColor = isHero ? "text-white/90" : "text-gray-600";

    return (
      <section
        ref={ref}
        className={cn(ctaSectionVariants({ background, size, className }))}
        {...props}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className={cn(alignClasses[align])}>
            <Heading as="h2" className={cn("mb-6 text-4xl font-bold", textColor)}>
              {title}
            </Heading>
            <Text variant="body" className={cn("text-xl mb-8 max-w-3xl mx-auto", subtitleColor)}>
              {subtitle}
            </Text>
            
            <div className={cn(
              "flex flex-col sm:flex-row gap-4",
              align === "center" && "justify-center",
              align === "left" && "justify-start",
              align === "right" && "justify-end"
            )}>
              <Button
                size="xl"
                onClick={primaryAction.onClick}
                className="hover:scale-105 hover:shadow-glow transition-all duration-200"
              >
                {primaryAction.text}
              </Button>
              
              {showSecondaryAction && secondaryAction && (
                <Button
                  variant="outline"
                  size="xl"
                  onClick={secondaryAction.onClick}
                  className={cn(
                    "hover:scale-105 transition-all duration-200",
                    isHero && "border-white text-white hover:bg-white hover:text-primary"
                  )}
                >
                  {secondaryAction.text}
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
CTASection.displayName = "CTASection";
