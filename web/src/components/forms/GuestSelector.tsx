"use client";
import { cn } from "@/lib/utils";
import { Users, Plus, Minus } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const guestSelectorVariants = cva(
  "w-full rounded-pill border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 bg-bg-1 focus:bg-bg-2",
  {
    variants: {
      size: {
        sm: "py-2 pl-10 pr-4 text-sm",
        md: "py-3 pl-12 pr-4 text-base",
        lg: "py-4 pl-12 pr-4 text-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface GuestOption {
  value: string;
  label: string;
  min?: number;
  max?: number;
}

export interface GuestSelectorProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof guestSelectorVariants> {
  options?: GuestOption[];
  value?: string;
  onGuestChange?: (value: string) => void;
  showIcon?: boolean;
  showCounter?: boolean;
  minGuests?: number;
  maxGuests?: number;
}

export const GuestSelector = React.forwardRef<HTMLDivElement, GuestSelectorProps>(
  ({ 
    className, 
    size, 
    options = [
      { value: "1", label: "1 person" },
      { value: "2-4", label: "2-4 people" },
      { value: "5-8", label: "5-8 people" },
      { value: "8+", label: "8+ people" },
    ],
    value = "2-4",
    onGuestChange,
    showIcon = true,
    showCounter = false,
    minGuests = 1,
    maxGuests = 20,
    ...props 
  }, ref) => {
    const [guestCount, setGuestCount] = React.useState(2);

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onGuestChange?.(e.target.value);
    };

    const handleCounterChange = (newCount: number) => {
      const clampedCount = Math.max(minGuests, Math.min(maxGuests, newCount));
      setGuestCount(clampedCount);
      onGuestChange?.(clampedCount.toString());
    };

    if (showCounter) {
      return (
        <div ref={ref} className={cn("relative", className)} {...props}>
          {showIcon && (
            <Users className={cn(
              "absolute top-1/2 transform -translate-y-1/2 text-gray-400",
              size === "sm" ? "left-3 h-4 w-4" : size === "md" ? "left-4 h-5 w-5" : "left-4 h-6 w-6"
            )} />
          )}
          <div className={cn(guestSelectorVariants({ size }), "flex items-center justify-between px-4")}>
            <span className="text-gray-700">
              {guestCount} {guestCount === 1 ? "person" : "people"}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCounterChange(guestCount - 1)}
                disabled={guestCount <= minGuests}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleCounterChange(guestCount + 1)}
                disabled={guestCount >= maxGuests}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        {showIcon && (
          <Users className={cn(
            "absolute top-1/2 transform -translate-y-1/2 text-gray-400",
            size === "sm" ? "left-3 h-4 w-4" : size === "md" ? "left-4 h-5 w-5" : "left-4 h-6 w-6"
          )} />
        )}
        <select
          value={value}
          onChange={handleSelectChange}
          className={cn(guestSelectorVariants({ size }))}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);
GuestSelector.displayName = "GuestSelector";
