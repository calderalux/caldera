"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const stepperVariants = cva(
  "flex items-center",
  {
    variants: {
      orientation: {
        horizontal: "flex-row",
        vertical: "flex-col",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
);

const stepVariants = cva(
  "flex items-center justify-center rounded-full border-2 transition-all duration-200",
  {
    variants: {
      status: {
        pending: "border-gray-300 bg-white text-gray-400",
        current: "border-primary bg-primary text-white",
        completed: "border-accent bg-accent text-white",
        error: "border-error bg-error text-white",
      },
      size: {
        sm: "h-8 w-8 text-xs",
        default: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
      },
    },
    defaultVariants: {
      status: "pending",
      size: "default",
    },
  }
);

const stepContentVariants = cva(
  "flex flex-col",
  {
    variants: {
      orientation: {
        horizontal: "ml-4",
        vertical: "mt-2",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
);

const connectorVariants = cva(
  "transition-colors duration-200",
  {
    variants: {
      status: {
        pending: "bg-gray-300",
        completed: "bg-accent",
        current: "bg-primary",
        error: "bg-error",
      },
      orientation: {
        horizontal: "h-0.5 flex-1",
        vertical: "w-0.5 h-8",
      },
    },
    defaultVariants: {
      status: "pending",
      orientation: "horizontal",
    },
  }
);

export interface StepProps {
  title: string;
  description?: string;
  status: "pending" | "current" | "completed" | "error";
  icon?: React.ReactNode;
  onClick?: () => void;
}

export interface StepperProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof stepperVariants> {
  steps: StepProps[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  allowClickOnCompleted?: boolean;
  size?: "sm" | "default" | "lg";
}

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({
    className,
    orientation = "horizontal",
    steps,
    currentStep,
    onStepClick,
    allowClickOnCompleted = true,
    size = "default",
    ...props
  }, ref) => {
    const getStepStatus = (index: number): "pending" | "current" | "completed" | "error" => {
      if (index < currentStep) return "completed";
      if (index === currentStep) return "current";
      return "pending";
    };

    const canClickStep = (index: number) => {
      if (!onStepClick) {
        return false;
      }
      if (index <= currentStep) {
        return true;
      }
      if (allowClickOnCompleted && index < steps.length) {
        return true;
      }
      return false;
    };

    return (
      <div
        ref={ref}
        className={cn(stepperVariants({ orientation, className }))}
        {...props}
      >
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isClickable = canClickStep(index);
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={index}>
              <div
                className={cn(
                  "flex items-center",
                  orientation === "vertical" && "flex-col"
                )}
              >
                <div
                  className={cn(
                    "relative",
                    isClickable && "cursor-pointer hover:scale-105 transition-transform"
                  )}
                  onClick={isClickable ? () => onStepClick?.(index) : undefined}
                >
                  <div
                    className={cn(
                      stepVariants({ status, size }),
                      isClickable && "hover:shadow-md"
                    )}
                  >
                    {status === "completed" ? (
                      <Check className="h-4 w-4" />
                    ) : step.icon ? (
                      step.icon
                    ) : (
                      <span className="font-medium">{index + 1}</span>
                    )}
                  </div>
                </div>

                <div className={cn(stepContentVariants({ orientation }))}>
                  <h3
                    className={cn(
                      "font-medium transition-colors",
                      status === "current" && "text-primary",
                      status === "completed" && "text-accent",
                      status === "error" && "text-error",
                      status === "pending" && "text-gray-500"
                    )}
                  >
                    {step.title}
                  </h3>
                  {step.description && (
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  )}
                </div>
              </div>

              {!isLast && (
                <div
                  className={cn(
                    connectorVariants({ 
                      status: index < currentStep ? "completed" : "pending",
                      orientation 
                    })
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }
);

Stepper.displayName = "Stepper";

export { Stepper, stepVariants };
