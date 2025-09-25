"use client";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { FeatureCard } from "./FeatureCard";
import { StatsGrid } from "@/components/common/StatsGrid";
import { Shield, Award, Users, Clock } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const trustSectionVariants = cva("py-20", {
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

export interface TrustFeature {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color?: "primary" | "secondary" | "accent" | "success" | "warning" | "error";
}

export interface TrustSectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof trustSectionVariants> {
  title?: string;
  subtitle?: string;
  features?: TrustFeature[];
  stats?: Array<{
    value: string | number;
    label: string;
    description?: string;
    icon?: React.ReactNode;
    color?: "primary" | "secondary" | "accent" | "success" | "warning" | "error";
  }>;
  showStats?: boolean;
  align?: "left" | "center" | "right";
}

export const TrustSection = React.forwardRef<HTMLElement, TrustSectionProps>(
  ({
    className,
    background,
    title = "Your trusted partner for luxury Nigerian experiences",
    subtitle = "We offer a range of high-end services and amenities to ensure the best of Nigeria is experienced with a compromising luxury of ease.",
    features = [
      {
        id: "hassle-free",
        icon: <Shield className="h-8 w-8" />,
        title: "Completely hassle-free travel",
        description: "We handle all the details so you can focus on enjoying your experience.",
        color: "success"
      },
      {
        id: "safety",
        icon: <Award className="h-8 w-8" />,
        title: "Safety & vetted partners",
        description: "All our partners are thoroughly vetted for safety and quality standards.",
        color: "accent"
      },
      {
        id: "concierge",
        icon: <Users className="h-8 w-8" />,
        title: "Concierge style planning",
        description: "Personalized service with dedicated travel concierge support.",
        color: "primary"
      },
      {
        id: "support",
        icon: <Clock className="h-8 w-8" />,
        title: "24/7 A-class support",
        description: "Round-the-clock assistance whenever you need it.",
        color: "secondary"
      }
    ],
    stats = [
      { value: "500+", label: "Experiences", color: "primary" },
      { value: "4.9", label: "Average Rating", color: "accent" },
      { value: "100%", label: "Satisfaction Rate", color: "success" },
      { value: "5 mins", label: "Response Time", color: "primary" },
    ],
    showStats = true,
    align = "center",
    ...props
  }, ref) => {
    const alignClasses = {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    };

    return (
      <section
        ref={ref}
        className={cn(trustSectionVariants({ background, className }))}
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
          
          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {features.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                animated={true}
              />
            ))}
          </div>
          
          {/* Statistics */}
          {showStats && (
            <StatsGrid
              stats={stats}
              columns={4}
              align="center"
              animated={true}
            />
          )}
        </div>
      </section>
    );
  }
);
TrustSection.displayName = "TrustSection";
