"use client";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { ServiceTag } from "./ServiceTag";
import { GetQuoteButton } from "./GetQuoteButton";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const servicesSectionVariants = cva("py-20", {
  variants: {
    background: {
      white: "bg-white",
      gray: "bg-gray-50",
      primary: "bg-primary/5",
    },
  },
  defaultVariants: {
    background: "white",
  },
});

export interface Service {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  active?: boolean;
}

export interface ServicesSectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof servicesSectionVariants> {
  title?: string;
  subtitle?: string;
  services?: Service[];
  selectedServices?: string[];
  onServiceToggle?: (serviceId: string, active: boolean) => void;
  onQuoteRequest?: () => void;
  showQuoteButton?: boolean;
  quoteButtonText?: string;
  align?: "left" | "center" | "right";
}

export const ServicesSection = React.forwardRef<HTMLElement, ServicesSectionProps>(
  ({
    className,
    background,
    title = "What do you need for your trip?",
    subtitle = "Select the services you're interested in to see personalized recommendations.",
    services = [
      { id: "hotels", label: "Hotels", count: 150 },
      { id: "flights", label: "Flights", count: 200 },
      { id: "car-rentals", label: "Car Rentals", count: 75 },
      { id: "restaurants", label: "Restaurants", count: 300 },
      { id: "nightlife", label: "Nightlife", count: 120 },
      { id: "activities", label: "Activities", count: 250 },
      { id: "shopping", label: "Shopping", count: 180 },
    ],
    selectedServices = [],
    onServiceToggle,
    onQuoteRequest,
    showQuoteButton = true,
    quoteButtonText = "Get a Quote for Special Services",
    align = "center",
    ...props
  }, ref) => {
    const handleServiceToggle = (serviceId: string, active: boolean) => {
      onServiceToggle?.(serviceId, active);
    };

    const alignClasses = {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    };

    return (
      <section
        ref={ref}
        className={cn(servicesSectionVariants({ background, className }))}
        {...props}
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className={cn("mb-12", alignClasses[align])}>
            <Heading as="h2" className="mb-6 text-4xl font-bold text-gray-900">
              {title}
            </Heading>
            <Text variant="body" className="text-xl text-gray-600 max-w-3xl mx-auto">
              {subtitle}
            </Text>
          </div>
          
          {/* Service Tags */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {services.map((service) => (
              <ServiceTag
                key={service.id}
                label={service.label}
                count={service.count}
                icon={service.icon}
                active={selectedServices.includes(service.id)}
                onToggle={(active) => handleServiceToggle(service.id, active)}
                className="hover:scale-105 transition-transform duration-200"
              />
            ))}
          </div>
          
          {/* Quote Button */}
          {showQuoteButton && (
            <div className={cn("flex justify-center", alignClasses[align])}>
              <GetQuoteButton
                variant="outline"
                size="lg"
                onQuoteRequest={onQuoteRequest}
                className="hover:scale-105 transition-transform duration-200"
              >
                {quoteButtonText}
              </GetQuoteButton>
            </div>
          )}
        </div>
      </section>
    );
  }
);
ServicesSection.displayName = "ServicesSection";
