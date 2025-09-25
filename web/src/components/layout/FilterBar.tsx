"use client";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const filterBarVariants = cva("flex gap-2", {
  variants: {
    align: {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
    },
    variant: {
      default: "flex-wrap",
      scrollable: "overflow-x-auto scrollbar-hide",
    },
  },
  defaultVariants: {
    align: "center",
    variant: "default",
  },
});

export interface FilterBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof filterBarVariants> {
  filters: Array<{
    id: string;
    label: string;
    count?: number;
    active?: boolean;
  }>;
  onFilterChange?: (filterId: string) => void;
  showCounts?: boolean;
}

export const FilterBar = React.forwardRef<HTMLDivElement, FilterBarProps>(
  ({ className, align, variant, filters, onFilterChange, showCounts = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(filterBarVariants({ align, variant, className }))}
        {...props}
      >
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange?.(filter.id)}
            className="transition-all duration-200"
          >
            <Badge
              variant={filter.active ? "default" : "outline"}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105",
                filter.active
                  ? "bg-primary text-white shadow-glow"
                  : "bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
              )}
            >
              {filter.label}
              {showCounts && filter.count && (
                <span className="ml-1 text-xs opacity-80">
                  ({filter.count})
                </span>
              )}
            </Badge>
          </button>
        ))}
      </div>
    );
  }
);
FilterBar.displayName = "FilterBar";
