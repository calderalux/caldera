import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../common/Button'

interface CarouselControlsProps {
  className?: string
  onPrevious?: () => void
  onNext?: () => void
  currentIndex?: number
  totalItems?: number
}

const CarouselControls: React.FC<CarouselControlsProps> = ({ 
  className = '', 
  onPrevious, 
  onNext, 
  currentIndex = 0, 
  totalItems = 3 
}) => {
  return (
    <div className={`flex items-center justify-center gap-4 mt-8 ${className}`}>
      {/* Previous Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onPrevious}
        className="hover:bg-gray-100"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      
      {/* Pagination Dots */}
      <div className="flex gap-2">
        {[...Array(totalItems)].map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentIndex ? 'bg-primary' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
      
      {/* Next Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onNext}
        className="hover:bg-gray-100"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  )
}

export default CarouselControls
