"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { cva, type VariantProps } from "class-variance-authority";

const heroHeadlineVariants = cva("mb-8", {
  variants: {
    align: {
      left: "text-left",
      center: "text-center", 
      right: "text-right",
    },
    size: {
      sm: "max-w-md",
      md: "max-w-lg",
      lg: "max-w-4xl",
      xl: "max-w-5xl",
    },
  },
  defaultVariants: {
    align: "center",
    size: "lg",
  },
});

export interface HeroHeadlineProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof heroHeadlineVariants> {
  title: string;
  subtitle: string;
  highlight?: string;
}

export const HeroHeadline = React.forwardRef<HTMLDivElement, HeroHeadlineProps>(
  ({ className, align, size, title, subtitle, highlight, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(heroHeadlineVariants({ align, size, className }))}
      {...props}
    >
      <Heading 
        as="h1" 
        align={align} 
        className="mb-6 text-text-inverse font-black leading-tight"
      >
        {highlight ? (
          <>
            {title.split(new RegExp(`(${highlight})`, "gi")).map((part, index) =>
              part.toLowerCase() === highlight?.toLowerCase() ? (
                <span key={index} className="text-gradient-primary">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </>
        ) : (
          title
        )}
      </Heading>
      
      <Text 
        variant="body" 
        align={align} 
        className="text-text-inverse/90 text-lg leading-relaxed max-w-2xl mx-auto"
      >
        {subtitle}
      </Text>
    </div>
  )
);
HeroHeadline.displayName = "HeroHeadline";
