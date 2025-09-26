'use client'

import React from 'react'
import { cn } from '@/lib/cn'

interface PaginationDotsProps {
  totalSlides: number
  currentSlide: number
  onSlideChange: (index: number) => void
  className?: string
  variant?: 'default' | 'minimal' | 'dots'
}

const PaginationDots: React.FC<PaginationDotsProps> = ({
  totalSlides,
  currentSlide,
  onSlideChange,
  className = '',
  variant = 'default',
}) => {
  const baseClasses = 'flex justify-center space-x-2'
  
  const variantClasses = {
    default: 'mt-4',
    minimal: 'mt-2',
    dots: 'mt-6',
  }

  const dotClasses = {
    default: 'w-2 h-2',
    minimal: 'w-1.5 h-1.5',
    dots: 'w-3 h-3',
  }

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {Array.from({ length: totalSlides }, (_, index) => (
        <button
          key={index}
          className={cn(
            'rounded-full transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary/20',
            dotClasses[variant],
            currentSlide === index
              ? 'bg-primary scale-125'
              : 'bg-gray-300 hover:bg-gray-400'
          )}
          onClick={() => onSlideChange(index)}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={currentSlide === index ? 'true' : 'false'}
        />
      ))}
    </div>
  )
}

export default PaginationDots
