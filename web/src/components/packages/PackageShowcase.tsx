"use client";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { Button } from "@/components/ui/button";
import { PackageCard } from "./PackageCard";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const packageShowcaseVariants = cva("py-20", {
  variants: {
    background: {
      white: "bg-white",
      gray: "bg-gray-50",
      primary: "bg-primary/5",
    },
  },
  defaultVariants: {
    background: "gray",
  },
});

export interface Package {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  location: string;
  rating: number;
  reviewCount: number;
  duration: string;
  groupSize: string;
  price: {
    original: string;
    discounted?: string;
    currency?: string;
  };
  inclusions: Array<{
    id: string;
    text: string;
    included: boolean;
  }>;
  badge?: string;
  discount?: number;
}

export interface PackageShowcaseProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof packageShowcaseVariants> {
  title?: string;
  subtitle?: string;
  packages?: Package[];
  onViewDetails?: (packageId: string) => void;
  onBookPackage?: (packageId: string) => void;
  onWishlist?: (packageId: string) => void;
  onViewAll?: () => void;
  onCreateCustom?: () => void;
  wishlistedIds?: string[];
  showViewAll?: boolean;
  showCreateCustom?: boolean;
  align?: "left" | "center" | "right";
}

export const PackageShowcase = React.forwardRef<HTMLElement, PackageShowcaseProps>(
  ({
    className,
    background,
    title = "Featured Travel Packages",
    subtitle = "Our packages are carefully curated to offer a seamless and memorable travel experience. From adventure to relaxation, we have something for everyone.",
    packages = [],
    onViewDetails,
    onBookPackage,
    onWishlist,
    onViewAll,
    onCreateCustom,
    wishlistedIds = [],
    showViewAll = true,
    showCreateCustom = true,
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
        className={cn(packageShowcaseVariants({ background, className }))}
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
          
          {/* Packages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                {...pkg}
                isWishlisted={wishlistedIds.includes(pkg.id)}
                onViewDetails={() => onViewDetails?.(pkg.id)}
                onBookPackage={() => onBookPackage?.(pkg.id)}
                onWishlist={() => onWishlist?.(pkg.id)}
              />
            ))}
          </div>
          
          {/* Bottom Actions */}
          <div className={cn("flex flex-col sm:flex-row gap-4 justify-center", alignClasses[align])}>
            {showViewAll && (
              <Button
                variant="outline"
                size="lg"
                onClick={onViewAll}
                className="hover:scale-105 transition-transform duration-200"
              >
                View All Packages
              </Button>
            )}
            
            {showCreateCustom && (
              <Button
                size="lg"
                onClick={onCreateCustom}
                className="hover:scale-105 hover:shadow-glow transition-all duration-200"
              >
                Create Custom Package
              </Button>
            )}
          </div>
          
          {/* Additional Info */}
          <div className="mt-8 text-center">
            <Text variant="caption" className="text-gray-600">
              All packages include 24/7 concierge support and are tailored to your preferences.
            </Text>
          </div>
        </div>
      </section>
    );
  }
);
PackageShowcase.displayName = "PackageShowcase";
