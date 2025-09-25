"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva(
  "font-heading font-bold text-text-primary leading-tight",
  {
    variants: {
      as: {
        h1: "text-h1 font-black leading-tight", // 48px, 900 weight
        h2: "text-h2 font-bold leading-snug",    // 40px, 700 weight
        h3: "text-h3 font-semibold leading-snug", // 36px, 600 weight
        h4: "text-h4 font-semibold leading-snug", // 32px, 600 weight
        h5: "text-h5 font-semibold leading-snug", // 28px, 600 weight
        h6: "text-h6 font-semibold leading-snug", // 28px, 600 weight
      },
      color: {
        default: "text-text-primary",
        primary: "text-primary",
        secondary: "text-secondary", 
        accent: "text-accent",
        muted: "text-text-secondary",
        inverse: "text-text-inverse",
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
    },
    defaultVariants: {
      as: "h1",
      color: "default",
      align: "left",
    },
  }
);

const textVariants = cva(
  "font-body text-text-primary leading-normal",
  {
    variants: {
      variant: {
        body: "text-body leading-relaxed",        // 16px, 400 weight
        "body-sm": "text-body-sm leading-normal", // 12px, 400 weight
        caption: "text-caption leading-normal",   // 14px, 400 weight
        "caption-sm": "text-caption-sm leading-normal", // 10px, 400 weight
      },
      color: {
        default: "text-text-primary",
        primary: "text-primary",
        secondary: "text-secondary",
        accent: "text-accent",
        muted: "text-text-secondary",
        tertiary: "text-text-tertiary",
        inverse: "text-text-inverse",
        error: "text-error",
        success: "text-success",
        warning: "text-warning",
      },
      weight: {
        light: "font-light",     // 300
        normal: "font-normal",   // 400
        medium: "font-medium",   // 500
        semibold: "font-semibold", // 600
        bold: "font-bold",       // 700
        black: "font-black",     // 900
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
        justify: "text-justify",
      },
    },
    defaultVariants: {
      variant: "body",
      color: "default",
      weight: "normal",
      align: "left",
    },
  }
);

export interface HeadingProps
  extends Omit<React.HTMLAttributes<HTMLHeadingElement>, 'color'>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as = "h1", color, align, children, ...props }, ref) => {
    const Component = as;
    
    return (
      <Component
        ref={ref}
        className={cn(headingVariants({ as, color, align, className }))}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
Heading.displayName = "Heading";

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div" | "label";
}

export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, as = "p", variant, color, weight, align, children, ...props }, ref) => {
    const Component = as;
    
    return (
      <Component
        ref={ref as any}
        className={cn(textVariants({ variant, color, weight, align, className }))}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
Text.displayName = "Text";

