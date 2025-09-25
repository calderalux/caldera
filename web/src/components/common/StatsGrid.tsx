"use client";
import { cn } from "@/lib/utils";
import { Text } from "@/components/design/typography";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const statsGridVariants = cva("grid gap-8", {
  variants: {
    columns: {
      2: "grid-cols-2",
      3: "grid-cols-1 md:grid-cols-3",
      4: "grid-cols-2 lg:grid-cols-4",
      5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    spacing: {
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-12",
    },
  },
  defaultVariants: {
    columns: 4,
    align: "center",
    spacing: "lg",
  },
});

export interface StatItem {
  value: string | number;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  color?: "primary" | "secondary" | "accent" | "success" | "warning" | "error";
}

export interface StatsGridProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statsGridVariants> {
  stats: StatItem[];
  showIcons?: boolean;
  animated?: boolean;
}

export const StatsGrid = React.forwardRef<HTMLDivElement, StatsGridProps>(
  ({ 
    className, 
    columns, 
    align, 
    spacing, 
    stats, 
    showIcons = false,
    animated = false,
    ...props 
  }, ref) => {
    const colorClasses = {
      primary: "text-primary",
      secondary: "text-secondary", 
      accent: "text-accent",
      success: "text-success",
      warning: "text-warning",
      error: "text-error",
    };

    return (
      <div
        ref={ref}
        className={cn(statsGridVariants({ columns, align, spacing, className }))}
        {...props}
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            className={cn(
              "group",
              animated && "hover:scale-105 transition-transform duration-200"
            )}
          >
            {showIcons && stat.icon && (
              <div className={cn(
                "mb-3",
                align === "center" && "flex justify-center",
                align === "right" && "flex justify-end"
              )}>
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center",
                  stat.color ? colorClasses[stat.color] : "text-primary",
                  "bg-gray-100 group-hover:bg-primary/10 transition-colors duration-200"
                )}>
                  {stat.icon}
                </div>
              </div>
            )}
            
            <Text 
              variant="body" 
              weight="bold" 
              className={cn(
                "text-4xl mb-2",
                stat.color ? colorClasses[stat.color] : "text-primary"
              )}
            >
              {stat.value}
            </Text>
            
            <Text variant="body" className="text-gray-600 mb-1">
              {stat.label}
            </Text>
            
            {stat.description && (
              <Text variant="caption" className="text-gray-500">
                {stat.description}
              </Text>
            )}
          </div>
        ))}
      </div>
    );
  }
);
StatsGrid.displayName = "StatsGrid";
