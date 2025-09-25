import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  "block w-full rounded-2xl border h-11 px-4 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500",
  {
    variants: {
      size: {
        sm: "h-9 px-3 text-xs",
        default: "h-11 px-4 text-sm",
        lg: "h-12 px-5 text-base",
      },
      variant: {
        default: "border-emerald-900/20 focus:border-primary",
        error: "border-red-500 focus:border-red-500 focus:ring-red-500",
        success: "border-green-500 focus:border-green-500 focus:ring-green-500",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  }
);

export interface InputProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  hasError?: boolean;
  hasSuccess?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, hasSuccess, size, variant, ...props }, ref) => {
    const inputVariant = hasError ? "error" : hasSuccess ? "success" : variant;
    
    return (
      <input
        ref={ref}
        className={cn(inputVariants({ size, variant: inputVariant, className }))}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";


