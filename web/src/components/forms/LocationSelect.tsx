"use client";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const locationSelectVariants = cva(
  "w-full rounded-pill border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 bg-bg-1 focus:bg-bg-2 appearance-none",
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

export interface LocationOption {
  value: string;
  label: string;
  country?: string;
}

export interface LocationSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
    VariantProps<typeof locationSelectVariants> {
  options?: LocationOption[];
  placeholder?: string;
  showIcon?: boolean;
  onLocationChange?: (value: string) => void;
}

export const LocationSelect = React.forwardRef<HTMLSelectElement, LocationSelectProps>(
  ({ 
    className, 
    size, 
    options = [
      { value: "lagos", label: "Lagos", country: "Nigeria" },
      { value: "abuja", label: "Abuja", country: "Nigeria" },
      { value: "calabar", label: "Calabar", country: "Nigeria" },
      { value: "port-harcourt", label: "Port Harcourt", country: "Nigeria" },
      { value: "kano", label: "Kano", country: "Nigeria" },
      { value: "ibadan", label: "Ibadan", country: "Nigeria" },
    ],
    placeholder = "Select your city",
    showIcon = true,
    onLocationChange,
    ...props 
  }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      onLocationChange?.(e.target.value);
      props.onChange?.(e);
    };

    return (
      <div className="relative">
        {showIcon && (
          <MapPin className={cn(
            "absolute top-1/2 transform -translate-y-1/2 text-gray-400",
            size === "sm" ? "left-3 h-4 w-4" : size === "md" ? "left-4 h-5 w-5" : "left-4 h-6 w-6"
          )} />
        )}
        <select
          ref={ref}
          className={cn(locationSelectVariants({ size, className }))}
          onChange={handleChange}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label} {option.country && `(${option.country})`}
            </option>
          ))}
        </select>
      </div>
    );
  }
);
LocationSelect.displayName = "LocationSelect";
