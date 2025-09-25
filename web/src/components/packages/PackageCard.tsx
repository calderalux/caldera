"use client";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Text, Heading } from "@/components/design/typography";
import { 
  Star, 
  MapPin, 
  Clock, 
  Users, 
  Check, 
  Heart,
  Calendar,
  Shield
} from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const packageCardVariants = cva("group overflow-hidden transition-all duration-300", {
  variants: {
    variant: {
      default: "hover:shadow-luxury-lg hover:-translate-y-1",
      elevated: "shadow-luxury-lg hover:shadow-2xl hover:-translate-y-2",
      glass: "bg-white/80 backdrop-blur-sm hover:bg-white/90",
    },
    size: {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
    },
  },
  defaultVariants: {
    variant: "elevated",
    size: "lg",
  },
});

export interface PackageInclusion {
  id: string;
  text: string;
  included: boolean;
}

export interface PackageCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof packageCardVariants> {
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
  inclusions: PackageInclusion[];
  badge?: string;
  onViewDetails?: () => void;
  onBookPackage?: () => void;
  onWishlist?: () => void;
  isWishlisted?: boolean;
  showWishlist?: boolean;
  discount?: number;
}

export const PackageCard = React.forwardRef<HTMLDivElement, PackageCardProps>(
  ({
    className,
    variant,
    size,
    image,
    imageAlt,
    title,
    description,
    location,
    rating,
    reviewCount,
    duration,
    groupSize,
    price,
    inclusions,
    badge,
    onViewDetails,
    onBookPackage,
    onWishlist,
    isWishlisted = false,
    showWishlist = true,
    discount,
    ...props
  }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn(packageCardVariants({ variant, size, className }))}
        {...props}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
          
          {/* Badge */}
          {badge && (
            <div className="absolute top-4 left-4 z-10">
              <Badge variant="accent" className="px-3 py-1">
                {badge}
              </Badge>
            </div>
          )}
          
          {/* Discount Badge */}
          {discount && (
            <div className="absolute top-4 right-4 z-10">
              <Badge variant="default" className="bg-success text-white">
                -{discount}%
              </Badge>
            </div>
          )}
          
          {/* Wishlist Button */}
          {showWishlist && (
            <div className="absolute top-4 right-4 z-10">
              <Button
                size="icon"
                variant="ghost"
                onClick={onWishlist}
                className={cn(
                  "w-10 h-10 bg-white/20 hover:bg-white/30 text-white transition-all duration-200",
                  isWishlisted && "text-red-500 bg-white/30"
                )}
              >
                <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
              </Button>
            </div>
          )}
          
          {/* Rating Badge */}
          <div className="absolute bottom-4 right-4 z-10">
            <div className="bg-black/80 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400" />
              {rating} ({reviewCount})
            </div>
          </div>
        </div>
        
        <CardContent className="p-6">
          {/* Location */}
          <div className="flex items-center gap-1 mb-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <Text variant="caption" className="text-gray-500">
              {location}
            </Text>
          </div>
          
          {/* Title */}
          <Heading as="h3" className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors">
            {title}
          </Heading>
          
          {/* Description */}
          <Text variant="body" className="text-gray-600 mb-4 line-clamp-2">
            {description}
          </Text>
          
          {/* Package Details */}
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {duration}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {groupSize}
            </div>
            <div className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              All inclusive
            </div>
          </div>
          
          {/* Inclusions */}
          <div className="mb-6">
            <Text variant="caption" weight="semibold" className="text-gray-700 mb-2 block">
              What's included:
            </Text>
            <div className="space-y-1">
              {inclusions.slice(0, 3).map((inclusion) => (
                <div key={inclusion.id} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success flex-shrink-0" />
                  <Text variant="caption" className="text-gray-600">
                    {inclusion.text}
                  </Text>
                </div>
              ))}
              {inclusions.length > 3 && (
                <Text variant="caption" className="text-primary ml-6">
                  +{inclusions.length - 3} more inclusions
                </Text>
              )}
            </div>
          </div>
          
          {/* Price and Actions */}
          <div className="flex items-center justify-between">
            <div>
              {price.discounted ? (
                <div className="flex items-center gap-2">
                  <Text variant="body" weight="bold" color="primary" className="text-2xl">
                    {price.discounted}
                  </Text>
                  <Text variant="caption" className="text-gray-500 line-through">
                    {price.original}
                  </Text>
                </div>
              ) : (
                <Text variant="body" weight="bold" color="primary" className="text-2xl">
                  {price.original}
                </Text>
              )}
              <Text variant="caption" className="text-gray-500">
                per person
              </Text>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={onViewDetails}
                className="hover:bg-primary hover:text-white transition-colors"
              >
                View Details
              </Button>
              <Button 
                size="sm"
                onClick={onBookPackage}
                className="hover:scale-105 hover:shadow-glow transition-all duration-200"
              >
                Book Package
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);
PackageCard.displayName = "PackageCard";
