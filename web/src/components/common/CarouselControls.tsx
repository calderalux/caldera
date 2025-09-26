'use client'

import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import Button from './Button'

interface CarouselControlsProps {
  onPrevious: () => void
  onNext: () => void
  canGoPrevious: boolean
  canGoNext: boolean
  className?: string
  variant?: 'default' | 'minimal' | 'floating'
}

const CarouselControls: React.FC<CarouselControlsProps> = ({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
  className = '',
  variant = 'default',
}) => {
  const baseClasses = 'flex items-center space-x-2'
  
  const variantClasses = {
    default: 'justify-center',
    minimal: 'justify-start',
    floating: 'absolute inset-0 pointer-events-none',
  }

  const buttonClasses = {
    default: 'shadow-luxury border-gray-200',
    minimal: 'shadow-sm border-gray-100',
    floating: 'absolute top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm shadow-luxury border-gray-200',
  }

  const leftButtonClasses = {
    floating: 'left-4',
  }

  const rightButtonClasses = {
    floating: 'right-4',
  }

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      <Button
        variant="outline"
        size="icon"
        className={cn(
          'transition-all duration-200',
          buttonClasses[variant],
          leftButtonClasses[variant as keyof typeof leftButtonClasses],
          !canGoPrevious && 'opacity-50 cursor-not-allowed'
        )}
        onClick={onPrevious}
        disabled={!canGoPrevious}
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        className={cn(
          'transition-all duration-200',
          buttonClasses[variant],
          rightButtonClasses[variant as keyof typeof rightButtonClasses],
          !canGoNext && 'opacity-50 cursor-not-allowed'
        )}
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default CarouselControls
