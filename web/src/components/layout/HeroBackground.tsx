"use client";
import Image from "next/image";
import { cn } from "@/lib/utils";
import * as React from "react";

export interface HeroBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl?: string;
  alt?: string;
  children?: React.ReactNode;
}

export const HeroBackground = React.forwardRef<HTMLDivElement, HeroBackgroundProps>(
  ({ className, imageUrl, alt = "Hero background image", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("absolute inset-0 w-full h-full overflow-hidden", className)}
        {...props}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={alt}
            fill
            priority
            className="object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-hero" />
        )}
        {children}
      </div>
    );
  }
);
HeroBackground.displayName = "HeroBackground";
