import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textareaVariants = cva(
  "block w-full rounded-2xl border px-4 py-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none",
  {
    variants: {
      size: {
        sm: "px-3 py-2 text-xs",
        default: "px-4 py-3 text-sm",
        lg: "px-5 py-4 text-base",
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

export interface TextareaProps 
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  hasError?: boolean;
  hasSuccess?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, hasSuccess, size, variant, rows = 4, ...props }, ref) => {
    const textareaVariant = hasError ? "error" : hasSuccess ? "success" : variant;
    
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(textareaVariants({ size, variant: textareaVariant, className }))}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";


