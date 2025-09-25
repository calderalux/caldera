"use client";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/design/typography";
import { Award, Globe, Users, Star, Shield, Clock } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const trustIndicatorsVariants = cva("flex flex-col gap-6 mt-12", {
  variants: {
    align: {
      left: "items-start",
      center: "items-center",
      right: "items-end",
    },
    variant: {
      default: "",
      minimal: "flex-row justify-center gap-4",
      detailed: "",
    },
  },
  defaultVariants: {
    align: "center",
    variant: "default",
  },
});

export interface TrustIndicatorsProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof trustIndicatorsVariants> {
  showBadges?: boolean;
  showStats?: boolean;
}

export const TrustIndicators = React.forwardRef<HTMLDivElement, TrustIndicatorsProps>(
  ({ className, align, variant, showBadges, showStats, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(trustIndicatorsVariants({ align, variant, className }))}
      {...props}
    >
      {showBadges && (
        <div className="flex flex-wrap justify-center gap-3">
          <Badge 
            variant="default" 
            size="lg"
            className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-4 py-2 rounded-full"
          >
            <Award className="h-4 w-4 mr-2" /> 
            Certified Luxury
          </Badge>
          <Badge 
            variant="secondary" 
            size="lg"
            className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-4 py-2 rounded-full"
          >
            <Globe className="h-4 w-4 mr-2" /> 
            Global Recognition
          </Badge>
          <Badge 
            variant="accent" 
            size="lg"
            className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-4 py-2 rounded-full"
          >
            <Users className="h-4 w-4 mr-2" /> 
            Expert Guides
          </Badge>
        </div>
      )}

      {showStats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8 w-full max-w-3xl">
          <div className="text-center">
            <Text variant="body" weight="black" className="text-4xl text-text-inverse mb-1">
              10K+
            </Text>
            <Text variant="caption" className="text-text-inverse/80">
              Travelers
            </Text>
          </div>
          <div className="text-center">
            <Text variant="body" weight="black" className="text-4xl text-text-inverse mb-1">
              50+
            </Text>
            <Text variant="caption" className="text-text-inverse/80">
              Destinations
            </Text>
          </div>
          <div className="text-center">
            <Text variant="body" weight="black" className="text-4xl text-text-inverse mb-1 flex items-center justify-center gap-1">
              4.9 
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            </Text>
            <Text variant="caption" className="text-text-inverse/80">
              Avg. Rating
            </Text>
          </div>
          <div className="text-center">
            <Text variant="body" weight="black" className="text-4xl text-text-inverse mb-1">
              24/7
            </Text>
            <Text variant="caption" className="text-text-inverse/80">
              Support
            </Text>
          </div>
        </div>
      )}
    </div>
  )
);
TrustIndicators.displayName = "TrustIndicators";
