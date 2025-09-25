"use client";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const serviceTagVariants = cva(
  "inline-flex items-center gap-2 px-4 py-2 rounded-pill font-medium transition-all duration-200 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-white border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary hover:bg-primary/5",
        active: "bg-primary text-white border-2 border-primary shadow-glow",
        outline: "bg-transparent border-2 border-gray-300 text-gray-700 hover:border-primary hover:text-primary",
        ghost: "bg-gray-100 text-gray-700 hover:bg-gray-200",
      },
      size: {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface ServiceTagProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onToggle'>,
    VariantProps<typeof serviceTagVariants> {
  label: string;
  count?: number;
  icon?: React.ReactNode;
  active?: boolean;
  onToggle?: (active: boolean) => void;
}

export const ServiceTag = React.forwardRef<HTMLButtonElement, ServiceTagProps>(
  ({ 
    className, 
    variant, 
    size, 
    label, 
    count, 
    icon, 
    active = false,
    onToggle,
    onClick,
    ...props 
  }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onToggle?.(!active);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        className={cn(
          serviceTagVariants({ 
            variant: active ? "active" : variant, 
            size, 
            className 
          })
        )}
        onClick={handleClick}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <span>{label}</span>
        {count !== undefined && (
          <span className="text-xs opacity-75">
            ({count})
          </span>
        )}
      </button>
    );
  }
);
ServiceTag.displayName = "ServiceTag";
