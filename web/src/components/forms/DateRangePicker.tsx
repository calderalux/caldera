"use client";
import * as React from "react";
import { DatePickerInput } from "@mantine/dates";
import { cn } from "@/lib/utils";
import { Calendar, X } from "lucide-react";
import Button from "@/components/common/Button";

export interface DateRangePickerProps {
  value?: [Date | null, Date | null];
  onChange?: (value: [Date | null, Date | null]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  clearable?: boolean;
  size?: "sm" | "md" | "lg";
  error?: string;
  label?: string;
  required?: boolean;
}

const DateRangePicker = React.forwardRef<HTMLDivElement, DateRangePickerProps>(
  ({
    value,
    onChange,
    placeholder = "Select date range",
    className,
    disabled,
    minDate,
    maxDate,
    clearable = true,
    size = "md",
    error,
    label,
    required,
    ...props
  }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);

    const sizeClasses = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-4 text-sm",
      lg: "h-12 px-5 text-base",
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange?.([null, null]);
    };

    const hasValue = value && (value[0] || value[1]);

    return (
      <div className={cn("space-y-2", className)}>
        {label && (
          <label className="text-sm font-medium text-gray-700">
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        
        <div className="relative" ref={ref}>
          <DatePickerInput
            type="range"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            minDate={minDate}
            maxDate={maxDate}
            clearable={false} // We handle clearing ourselves
            size={size}
            leftSection={<Calendar className="h-4 w-4 text-gray-400" />}
            classNames={{
              input: cn(
                "rounded-pill border-2 border-gray-200 bg-white text-gray-900 placeholder:text-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200",
                sizeClasses[size],
                error && "border-error focus:border-error focus:ring-error/20",
                disabled && "bg-gray-50 text-gray-500 cursor-not-allowed",
                className
              ),
            }}
            {...props}
          />
          
          {clearable && hasValue && !disabled && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100"
              onClick={handleClear}
              aria-label="Clear date range"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
        
        {error && (
          <p className="text-sm text-error flex items-center gap-1">
            <span className="text-xs">⚠</span>
            {error}
          </p>
        )}
      </div>
    );
  }
);

DateRangePicker.displayName = "DateRangePicker";

export { DateRangePicker };

