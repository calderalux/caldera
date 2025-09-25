"use client";
import { cn } from "@/lib/utils";
import { ExperienceCard } from "./ExperienceCard";
import { ResultsCounter } from "@/components/layout/ResultsCounter";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const experienceGridVariants = cva("grid gap-8", {
  variants: {
    columns: {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    },
    spacing: {
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-12",
    },
  },
  defaultVariants: {
    columns: 3,
    spacing: "lg",
  },
});

export interface Experience {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  location: string;
  rating: number;
  reviewCount: number;
  price: string;
  duration: string;
  travelers: string;
  badge?: string;
  features?: string[];
}

export interface ExperienceGridProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof experienceGridVariants> {
  experiences: Experience[];
  showResultsCounter?: boolean;
  showSorting?: boolean;
  onViewDetails?: (experienceId: string) => void;
  onBookNow?: (experienceId: string) => void;
  onWishlist?: (experienceId: string) => void;
  onSortChange?: (value: string) => void;
  wishlistedIds?: string[];
}

export const ExperienceGrid = React.forwardRef<HTMLDivElement, ExperienceGridProps>(
  ({
    className,
    columns,
    spacing,
    experiences,
    showResultsCounter = true,
    showSorting = true,
    onViewDetails,
    onBookNow,
    onWishlist,
    onSortChange,
    wishlistedIds = [],
    ...props
  }, ref) => {
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        {/* Results Counter */}
        {showResultsCounter && (
          <div className="mb-8">
            <ResultsCounter
              count={experiences.length}
              showSorting={showSorting}
              onSortChange={onSortChange}
            />
          </div>
        )}
        
        {/* Grid */}
        <div className={cn(experienceGridVariants({ columns, spacing }))}>
          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              {...experience}
              isWishlisted={wishlistedIds.includes(experience.id)}
              onViewDetails={() => onViewDetails?.(experience.id)}
              onBookNow={() => onBookNow?.(experience.id)}
              onWishlist={() => onWishlist?.(experience.id)}
            />
          ))}
        </div>
      </div>
    );
  }
);
ExperienceGrid.displayName = "ExperienceGrid";
