import React from 'react'
import Image from 'next/image'
import { Heart, Share2, Star, Clock, Users } from 'lucide-react'
import Button from '../common/Button'

interface Experience {
  id: string
  title: string
  description: string
  image: string
  price: string
  rating: number
  reviewCount: number
  badge?: string
  features: string[]
  location: string
  duration: string
  groupSize: string
}

interface ExperienceCardProps {
  experience: Experience
  className?: string
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ 
  experience, 
  className = '' 
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-luxury hover:shadow-luxury-lg transition-all duration-300 overflow-hidden group ${className}`}>
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Price Overlay - Bottom Right */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-gray-900/90 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-white text-xs font-medium">{experience.price}</span>
          </div>
        </div>
        
        {/* Action Icons - Top Right */}
        <div className="absolute top-3 right-3 flex gap-1">
          <button className="p-1.5 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200">
            <Heart className="h-3 w-3 text-white" />
          </button>
          <button className="p-1.5 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200">
            <Share2 className="h-3 w-3 text-white" />
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-3">
        {/* Location */}
        <p className="text-xs text-gray-500 mb-1">{experience.location}</p>
        
        {/* Title and Rating */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-heading text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors duration-200 leading-tight">
            {experience.title}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-xs font-medium text-gray-700">
              {experience.rating} ({experience.reviewCount})
            </span>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-xs text-gray-600 mb-2 line-clamp-2 leading-relaxed">
          {experience.description}
        </p>
        
        {/* Features Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {experience.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>
        
        {/* Duration and Group Size */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{experience.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{experience.groupSize}</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-1">
          <Button variant="outline" size="sm" className="flex-1">
            View Details
          </Button>
          <Button variant="primary" size="sm" className="flex-1">
            Book Now
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ExperienceCard
