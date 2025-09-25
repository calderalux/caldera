"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const getQuoteButtonVariants = cva(
  "inline-flex items-center gap-2 font-medium transition-all duration-200",
  {
    variants: {
      variant: {
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:scale-105 hover:shadow-glow",
        primary: "bg-primary text-white hover:bg-primary/90 hover:scale-105 hover:shadow-glow",
        ghost: "text-primary hover:bg-primary/10 hover:scale-105",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  }
);

export interface GetQuoteButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof getQuoteButtonVariants> {
  children?: React.ReactNode;
  showIcon?: boolean;
  showArrow?: boolean;
  onQuoteRequest?: () => void;
}

export const GetQuoteButton = React.forwardRef<HTMLButtonElement, GetQuoteButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    children = "Get a Quote",
    showIcon = true,
    showArrow = true,
    onQuoteRequest,
    onClick,
    ...props 
  }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onQuoteRequest?.();
      onClick?.(e);
    };

    return (
      <Button
        ref={ref}
        variant={variant === "primary" ? "primary" : variant === "outline" ? "outline" : "ghost"}
        size={size === "md" ? "lg" : size}
        className={cn(getQuoteButtonVariants({ variant, size, className }))}
        onClick={handleClick}
        {...props}
      >
        {showIcon && <MessageCircle className="h-4 w-4" />}
        <span>{children}</span>
        {showArrow && <ArrowRight className="h-4 w-4" />}
      </Button>
    );
  }
);
GetQuoteButton.displayName = "GetQuoteButton";
