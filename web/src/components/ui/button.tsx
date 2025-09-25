"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none gap-2",
  {
    variants: {
      variant: {
        // Primary button
        primary: "bg-gradient-primary text-text-inverse hover:shadow-glow hover:scale-105 active:scale-95 rounded-pill",
        // Secondary button
        secondary: "bg-gradient-secondary text-text-inverse hover:shadow-glow-secondary hover:scale-105 active:scale-95 rounded-pill",
        // Outline button
        outline: "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-text-inverse hover:shadow-glow rounded-pill",
        // Ghost button
        ghost: "text-primary hover:bg-primary/10 hover:text-primary rounded-pill",
        // Link button
        link: "text-primary underline-offset-4 hover:underline bg-transparent",
        // Accent button
        accent: "bg-gradient-accent text-text-inverse hover:shadow-glow hover:scale-105 active:scale-95 rounded-pill",
      },
      size: {
        sm: "h-9 px-4 text-body-sm rounded-pill",
        default: "h-11 px-6 text-body rounded-pill",
        lg: "h-12 px-8 text-body rounded-pill",
        xl: "h-14 px-10 text-h6 rounded-pill",
        icon: "h-11 w-11 p-0 rounded-pill",
      },
      loading: {
        true: "cursor-wait",
        false: "",
      },
    },
    defaultVariants: { 
      variant: "primary", 
      size: "default",
      loading: false 
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    loading, 
    leftIcon, 
    rightIcon, 
    children, 
    disabled,
    ...props 
  }, ref) => {
    const isDisabled = disabled || loading;
    
    return (
      <button 
        ref={ref} 
        className={cn(buttonVariants({ variant, size, loading, className }))} 
        disabled={isDisabled}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {!loading && leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children && <span>{children}</span>}
        {!loading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);
Button.displayName = "Button";


