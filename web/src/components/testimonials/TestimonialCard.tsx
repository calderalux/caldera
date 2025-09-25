"use client";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Text, Heading } from "@/components/design/typography";
import { Star, MapPin, Calendar } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const testimonialCardVariants = cva("group transition-all duration-300", {
  variants: {
    variant: {
      default: "hover:shadow-luxury-lg hover:-translate-y-1",
      elevated: "shadow-luxury-lg hover:shadow-2xl hover:-translate-y-2",
      glass: "bg-white/80 backdrop-blur-sm hover:bg-white/90",
    },
    size: {
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: {
    variant: "elevated",
    size: "md",
  },
});

export interface TestimonialCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof testimonialCardVariants> {
  name: string;
  location: string;
  rating: number;
  text: string;
  experience?: string;
  date?: string;
  image?: string;
  verified?: boolean;
  showVerified?: boolean;
  showExperience?: boolean;
  showDate?: boolean;
}

export const TestimonialCard = React.forwardRef<HTMLDivElement, TestimonialCardProps>(
  ({
    className,
    variant,
    size,
    name,
    location,
    rating,
    text,
    experience,
    date,
    image,
    verified = true,
    showVerified = true,
    showExperience = true,
    showDate = true,
    ...props
  }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn(testimonialCardVariants({ variant, size, className }))}
        {...props}
      >
        <CardContent className="p-0">
          {/* Rating */}
          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-4 w-4",
                  i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                )}
              />
            ))}
            <Text variant="caption" className="text-gray-500 ml-2">
              {rating === 5 ? "Excellent" : rating >= 4 ? "Very Good" : "Good"}
            </Text>
          </div>
          
          {/* Testimonial Text */}
          <Text variant="body" className="text-gray-700 mb-4 italic">
            "{text}"
          </Text>
          
          {/* Customer Info */}
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {image ? (
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                name.charAt(0)
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Text variant="body" weight="semibold" className="text-gray-900">
                  {name}
                </Text>
                {verified && showVerified && (
                  <Badge variant="accent" className="text-xs px-2 py-0.5">
                    Verified
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {location}
                </div>
                {showDate && date && (
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {date}
                  </div>
                )}
              </div>
              
              {showExperience && experience && (
                <Text variant="caption" className="text-gray-600 mt-1">
                  {experience}
                </Text>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);
TestimonialCard.displayName = "TestimonialCard";
