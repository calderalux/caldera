"use client";
import { cn } from "@/lib/utils";
import { Text } from "@/components/design/typography";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const resultsCounterVariants = cva("flex items-center justify-between", {
  variants: {
    align: {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
    },
  },
  defaultVariants: {
    align: "left",
  },
});

export interface ResultsCounterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof resultsCounterVariants> {
  count: number;
  sortOptions?: Array<{
    value: string;
    label: string;
  }>;
  onSortChange?: (value: string) => void;
  defaultSort?: string;
  showSorting?: boolean;
}

export const ResultsCounter = React.forwardRef<HTMLDivElement, ResultsCounterProps>(
  ({ 
    className, 
    align, 
    count, 
    sortOptions = [
      { value: "popular", label: "Most Popular" },
      { value: "price-low", label: "Price: Low to High" },
      { value: "price-high", label: "Price: High to Low" },
      { value: "rating", label: "Highest Rated" },
      { value: "newest", label: "Newest" },
    ],
    onSortChange,
    defaultSort = "popular",
    showSorting = true,
    ...props 
  }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(resultsCounterVariants({ align, className }))}
        {...props}
      >
        <Text variant="body" className="text-gray-600">
          <span className="font-semibold text-gray-900">{count}</span> experiences found
        </Text>
        
        {showSorting && (
          <div className="flex items-center gap-2">
            <Text variant="caption" className="text-gray-500">
              Sort by:
            </Text>
            <Select
              value={defaultSort}
              onValueChange={onSortChange}
            >
              <SelectTrigger className="min-w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    );
  }
);
ResultsCounter.displayName = "ResultsCounter";
