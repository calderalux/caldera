"use client";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Text, Heading } from "@/components/design/typography";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const featureCardVariants = cva(
  "group text-center p-6 transition-all duration-300",
  {
    variants: {
      variant: {
        default: "hover:shadow-luxury-lg hover:-translate-y-1",
        elevated: "shadow-luxury-lg hover:shadow-2xl hover:-translate-y-2",
        glass: "bg-white/80 backdrop-blur-sm hover:bg-white/90",
        minimal: "hover:bg-gray-50",
      },
      size: {
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "glass",
      size: "md",
    },
  }
);

export interface FeatureCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof featureCardVariants> {
  icon: React.ReactNode;
  title: string;
  description: string;
  color?: "primary" | "secondary" | "accent" | "success" | "warning" | "error";
  showIcon?: boolean;
  animated?: boolean;
}

export const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({
    className,
    variant,
    size,
    icon,
    title,
    description,
    color = "primary",
    showIcon = true,
    animated = true,
    ...props
  }, ref) => {
    const colorClasses = {
      primary: "text-primary bg-primary/10 group-hover:bg-primary/20",
      secondary: "text-secondary bg-secondary/10 group-hover:bg-secondary/20",
      accent: "text-accent bg-accent/10 group-hover:bg-accent/20",
      success: "text-success bg-success/10 group-hover:bg-success/20",
      warning: "text-warning bg-warning/10 group-hover:bg-warning/20",
      error: "text-error bg-error/10 group-hover:bg-error/20",
    };

    return (
      <Card
        ref={ref}
        className={cn(featureCardVariants({ variant, size, className }))}
        {...props}
      >
        <CardContent className="p-0">
          {showIcon && (
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300",
              colorClasses[color],
              animated && "group-hover:scale-110"
            )}>
              {icon}
            </div>
          )}
          
          <Heading as="h3" className="text-lg font-semibold mb-2 text-gray-900">
            {title}
          </Heading>
          
          <Text variant="caption" className="text-gray-600">
            {description}
          </Text>
        </CardContent>
      </Card>
    );
  }
);
FeatureCard.displayName = "FeatureCard";
