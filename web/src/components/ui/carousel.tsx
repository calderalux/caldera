"use client";
import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CarouselProps {
  children: React.ReactNode;
  className?: string;
  showDots?: boolean;
  showArrows?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  loop?: boolean;
  slidesToShow?: number;
  slidesToScroll?: number;
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({
    children,
    className,
    showDots = true,
    showArrows = true,
    autoPlay = false,
    autoPlayInterval = 3000,
    loop = true,
    slidesToShow = 1,
    slidesToScroll = 1,
    ...props
  }, ref) => {
    const [emblaRef, emblaApi] = useEmblaCarousel({
      loop,
      slidesToScroll,
      breakpoints: {
        "(min-width: 768px)": { slidesToScroll: slidesToShow },
      },
    });

    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([]);

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev();
    }
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext();
    }
  }, [emblaApi]);

  const scrollTo = React.useCallback(
    (index: number) => {
      if (emblaApi) {
        emblaApi.scrollTo(index);
      }
    },
    [emblaApi]
  );

  const onSelect = React.useCallback(() => {
    if (!emblaApi) {
      return;
    }
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

    React.useEffect(() => {
      if (!emblaApi) {
        return;
      }

      onSelect();
      setScrollSnaps(emblaApi.scrollSnapList());
      emblaApi.on("select", onSelect);
      emblaApi.on("reInit", onSelect);

      return () => {
        emblaApi.off("select", onSelect);
        emblaApi.off("reInit", onSelect);
      };
    }, [emblaApi, onSelect]);

    // Auto-play functionality
    React.useEffect(() => {
      if (!autoPlay || !emblaApi) {
        return;
      }

      const interval = setInterval(() => {
        emblaApi.scrollNext();
      }, autoPlayInterval);

      return () => clearInterval(interval);
    }, [autoPlay, autoPlayInterval, emblaApi]);

    const childrenArray = React.Children.toArray(children);
    const totalSlides = childrenArray.length;

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div className="overflow-hidden rounded-card" ref={emblaRef}>
          <div className="flex">
            {childrenArray.map((child, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] min-w-0 px-2"
                style={{
                  flexBasis: `${100 / slidesToShow}%`,
                }}
              >
                {child}
              </div>
            ))}
          </div>
        </div>

        {showArrows && totalSlides > slidesToShow && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white shadow-lg"
              onClick={scrollPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white shadow-lg"
              onClick={scrollNext}
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        )}

        {showDots && totalSlides > 1 && (
          <div className="flex justify-center mt-4 space-x-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "h-2 w-2 rounded-full transition-all duration-200",
                  index === selectedIndex
                    ? "bg-primary w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                )}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = "Carousel";

export { Carousel };
