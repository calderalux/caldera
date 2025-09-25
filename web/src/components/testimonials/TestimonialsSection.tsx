"use client";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design/typography";
import { TestimonialCard } from "./TestimonialCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const testimonialsSectionVariants = cva("py-20", {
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

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  experience?: string;
  date?: string;
  image?: string;
  verified?: boolean;
}

export interface TestimonialsSectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof testimonialsSectionVariants> {
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
  showControls?: boolean;
  showPagination?: boolean;
  itemsPerView?: number;
  align?: "left" | "center" | "right";
  onPrevious?: () => void;
  onNext?: () => void;
  onTestimonialClick?: (testimonialId: string) => void;
}

export const TestimonialsSection = React.forwardRef<HTMLElement, TestimonialsSectionProps>(
  ({
    className,
    background,
    title = "Loved by Travelers Worldwide",
    subtitle = "Read what our customers are saying about their unforgettable trips with us.",
    testimonials = [],
    showControls = true,
    showPagination = true,
    itemsPerView = 3,
    align = "center",
    onPrevious,
    onNext,
    onTestimonialClick,
    ...props
  }, ref) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    
    const alignClasses = {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    };

    const handlePrevious = () => {
      const newIndex = currentIndex > 0 ? currentIndex - 1 : testimonials.length - itemsPerView;
      setCurrentIndex(newIndex);
      onPrevious?.();
    };

    const handleNext = () => {
      const newIndex = currentIndex < testimonials.length - itemsPerView ? currentIndex + 1 : 0;
      setCurrentIndex(newIndex);
      onNext?.();
    };

    const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerView);

    return (
      <section
        ref={ref}
        className={cn(testimonialsSectionVariants({ background, className }))}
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
          
          {/* Testimonials Grid/Carousel */}
          <div className="relative">
            {/* Navigation Controls */}
            {showControls && testimonials.length > itemsPerView && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePrevious}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-white shadow-lg hover:shadow-xl"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNext}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-white shadow-lg hover:shadow-xl"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}
            
            {/* Testimonials Grid */}
            <div className={cn(
              "grid gap-8",
              itemsPerView === 1 && "grid-cols-1",
              itemsPerView === 2 && "grid-cols-1 md:grid-cols-2",
              itemsPerView === 3 && "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
              itemsPerView === 4 && "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
            )}>
              {visibleTestimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  {...testimonial}
                  onClick={() => onTestimonialClick?.(testimonial.id)}
                  className="cursor-pointer hover:scale-105 transition-transform duration-200"
                />
              ))}
            </div>
          </div>
          
          {/* Pagination Dots */}
          {showPagination && testimonials.length > itemsPerView && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: Math.ceil(testimonials.length / itemsPerView) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index * itemsPerView)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-200",
                    index === Math.floor(currentIndex / itemsPerView)
                      ? "bg-primary scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }
);
TestimonialsSection.displayName = "TestimonialsSection";
