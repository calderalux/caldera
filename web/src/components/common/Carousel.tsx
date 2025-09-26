'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import Button from './Button'

interface CarouselProps {
  children: React.ReactNode[]
  className?: string
  showControls?: boolean
  showDots?: boolean
  autoPlay?: boolean
  autoPlayInterval?: number
  loop?: boolean
  onSlideChange?: (index: number) => void
}

const Carousel: React.FC<CarouselProps> = ({
  children,
  className = '',
  showControls = true,
  showDots = true,
  autoPlay = false,
  autoPlayInterval = 3000,
  loop = true,
  onSlideChange,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const autoPlayRef = useRef<NodeJS.Timeout>()

  const totalSlides = children.length
  const isAtStart = currentIndex === 0
  const isAtEnd = currentIndex === totalSlides - 1

  const goToSlide = (index: number) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentIndex(index)
      onSlideChange?.(index)
    }
  }

  const goToNext = () => {
    if (loop || !isAtEnd) {
      const nextIndex = isAtEnd && loop ? 0 : currentIndex + 1
      goToSlide(nextIndex)
    }
  }

  const goToPrevious = () => {
    if (loop || !isAtStart) {
      const prevIndex = isAtStart && loop ? totalSlides - 1 : currentIndex - 1
      goToSlide(prevIndex)
    }
  }

  const handleDragEnd = (event: any, info: PanInfo) => {
    setIsDragging(false)
    
    const threshold = 50
    const velocity = info.velocity.x
    
    if (Math.abs(info.offset.x) > threshold || Math.abs(velocity) > 500) {
      if (info.offset.x > 0) {
        goToPrevious()
      } else {
        goToNext()
      }
    }
  }

  const handleDragStart = () => {
    setIsDragging(true)
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current)
    }
  }

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && !isDragging) {
      autoPlayRef.current = setInterval(() => {
        goToNext()
      }, autoPlayInterval)
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current)
      }
    }
  }, [autoPlay, autoPlayInterval, currentIndex, isDragging])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current)
      }
    }
  }, [])

  return (
    <div className={cn('relative w-full', className)}>
      {/* Carousel Container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-lg"
      >
        <motion.div
          className="flex"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          animate={{
            x: `-${currentIndex * 100}%`,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
          }}
          style={{
            width: `${totalSlides * 100}%`,
          }}
        >
          {children.map((child, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full"
              style={{ width: `${100 / totalSlides}%` }}
            >
              {child}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigation Controls */}
      {showControls && totalSlides > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className={cn(
              'absolute left-4 top-1/2 -translate-y-1/2 z-10',
              'bg-white/80 backdrop-blur-sm hover:bg-white',
              'shadow-luxury border-gray-200',
              isAtStart && !loop && 'opacity-50 cursor-not-allowed'
            )}
            onClick={goToPrevious}
            disabled={isAtStart && !loop}
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className={cn(
              'absolute right-4 top-1/2 -translate-y-1/2 z-10',
              'bg-white/80 backdrop-blur-sm hover:bg-white',
              'shadow-luxury border-gray-200',
              isAtEnd && !loop && 'opacity-50 cursor-not-allowed'
            )}
            onClick={goToNext}
            disabled={isAtEnd && !loop}
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}

      {/* Pagination Dots */}
      {showDots && totalSlides > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {children.map((_, index) => (
            <button
              key={index}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-primary/20',
                currentIndex === index
                  ? 'bg-primary scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              )}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Carousel
