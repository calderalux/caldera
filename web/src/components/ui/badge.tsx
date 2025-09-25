"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Primary badge
        default: "bg-primary text-white hover:bg-primary/90",
        // Secondary badge
        secondary: "bg-secondary text-white hover:bg-secondary/90",
        // Accent badge
        accent: "bg-accent text-white hover:bg-accent/90",
        // Outline badge
        outline: "border border-primary text-primary hover:bg-primary hover:text-white",
        // Ghost badge
        ghost: "text-primary hover:bg-primary/10",
        // Success badge
        success: "bg-success text-white hover:bg-success/90",
        // Warning badge
        warning: "bg-warning text-white hover:bg-warning/90",
        // Error badge
        error: "bg-error text-white hover:bg-error/90",
        // Info badge
        info: "bg-info text-white hover:bg-info/90",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        default: "px-3 py-1.5 text-xs",
        lg: "px-4 py-2 text-sm",
      },
      interactive: {
        true: "cursor-pointer hover:scale-105 active:scale-95",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      interactive: false,
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  onRemove?: () => void;
  removable?: boolean;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, interactive, removable, onRemove, children, ...props }, ref) => {
    const handleRemove = (e: React.MouseEvent) => {
      e.stopPropagation();
      onRemove?.();
    };

    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant, size, interactive, className }))}
        {...props}
      >
        <span>{children}</span>
        {removable && (
          <button
            type="button"
            onClick={handleRemove}
            className="ml-1 hover:bg-black/10 rounded-full p-0.5 transition-colors"
            aria-label="Remove badge"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    );
  }
);
Badge.displayName = "Badge";

// Chip component (alias for Badge with different default styling)
export interface ChipProps extends BadgeProps {
  selected?: boolean;
}

const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  ({ className, selected, ...props }, ref) => {
    return (
      <Badge
        ref={ref}
        className={cn(
          selected && "bg-primary text-white ring-2 ring-primary/20",
          className
        )}
        {...props}
      />
    );
  }
);
Chip.displayName = "Chip";

export { Badge, badgeVariants, Chip };


