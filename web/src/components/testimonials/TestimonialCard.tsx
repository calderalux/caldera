import React from 'react'
import Image from 'next/image'
import { Star, MapPin } from 'lucide-react'
import Badge from '../common/Badge'

interface Testimonial {
  id: string
  name: string
  location: string
  experience: string
  rating: number
  quote: string
  avatar: string
  verified: boolean
}

interface TestimonialCardProps {
  testimonial: Testimonial
  className?: string
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  testimonial, 
  className = '' 
}) => {
  return (
    <div className={`bg-bg-2 rounded-2xl shadow-luxury p-8 hover:shadow-luxury-lg transition-all duration-300 ${className}`}>
      {/* Verified Badge */}
      {testimonial.verified && (
        <div className="mb-4">
          <Badge variant="accent" size="sm">Verified Review</Badge>
        </div>
      )}
      
      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < testimonial.rating ? 'text-accent fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      
      {/* Quote */}
      <blockquote className="text-body text-text-primary mb-6 italic">
        "{testimonial.quote}"
      </blockquote>
      
      {/* Customer Info */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="font-semibold text-text-primary">{testimonial.name}</div>
          <div className="flex items-center gap-1 text-caption text-text-tertiary">
            <MapPin className="h-3 w-3" />
            <span>{testimonial.location}</span>
          </div>
          <div className="text-caption text-text-secondary">
            {testimonial.experience}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
