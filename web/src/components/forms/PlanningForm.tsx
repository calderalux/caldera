"use client";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LocationSelect } from "./LocationSelect";
import { DateRangePicker } from "./DateRangePicker";
import { GuestSelector } from "./GuestSelector";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const planningFormVariants = cva("w-full", {
  variants: {
    layout: {
      horizontal: "flex flex-col lg:flex-row gap-4",
      vertical: "flex flex-col gap-4",
      grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",
    },
    size: {
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: {
    layout: "horizontal",
    size: "md",
  },
});

export interface PlanningFormData {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: string;
}

export interface PlanningFormProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSubmit'>,
    VariantProps<typeof planningFormVariants> {
  data?: PlanningFormData;
  onDataChange?: (data: PlanningFormData) => void;
  onSubmit?: (data: PlanningFormData) => void;
  onSecondaryAction?: () => void;
  primaryActionText?: string;
  secondaryActionText?: string;
  showSecondaryAction?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

export const PlanningForm = React.forwardRef<HTMLDivElement, PlanningFormProps>(
  ({
    className,
    layout,
    size,
    data = {
      location: "",
      checkIn: null,
      checkOut: null,
      guests: "2-4",
    },
    onDataChange,
    onSubmit,
    onSecondaryAction,
    primaryActionText = "Start Planning",
    secondaryActionText = "Browse experiences",
    showSecondaryAction = true,
    loading = false,
    disabled = false,
    ...props
  }, ref) => {
    const [formData, setFormData] = React.useState<PlanningFormData>(data);

    const handleDataChange = (field: keyof PlanningFormData, value: any) => {
      const newData = { ...formData, [field]: value };
      setFormData(newData);
      onDataChange?.(newData);
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit?.(formData);
    };

    return (
      <Card ref={ref} className={cn("shadow-luxury-lg", className)} {...props}>
        <CardContent className={cn(planningFormVariants({ size }))}>
          <form onSubmit={handleSubmit} className={cn(planningFormVariants({ layout }))}>
            {/* Location Select */}
            <div className="flex-1">
              <LocationSelect
                value={formData.location}
                onLocationChange={(value) => handleDataChange("location", value)}
                disabled={disabled}
              />
            </div>

            {/* Date Range Picker */}
            <div className="flex-1">
            <DateRangePicker
              value={[formData.checkIn, formData.checkOut]}
              onChange={(dates) => {
                if (dates) {
                  handleDataChange("checkIn", dates[0]);
                  handleDataChange("checkOut", dates[1]);
                }
              }}
              disabled={disabled}
            />
            </div>

            {/* Guest Selector */}
            <div className="flex-1">
              <GuestSelector
                value={formData.guests}
                onGuestChange={(value) => handleDataChange("guests", value)}
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 lg:flex-col xl:flex-row">
              <Button
                type="submit"
                size="lg"
                disabled={disabled || loading}
                className="w-full sm:w-auto lg:w-full xl:w-auto hover:scale-105 hover:shadow-glow transition-all duration-200"
              >
                {loading ? "Planning..." : primaryActionText}
              </Button>
              
              {showSecondaryAction && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={onSecondaryAction}
                  disabled={disabled}
                  className="w-full sm:w-auto lg:w-full xl:w-auto"
                >
                  {secondaryActionText}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }
);
PlanningForm.displayName = "PlanningForm";
