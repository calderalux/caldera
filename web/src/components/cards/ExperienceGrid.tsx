import React from 'react'
import ExperienceCard from './ExperienceCard'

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

interface ExperienceGridProps {
  className?: string
  experiences?: Experience[]
}

const ExperienceGrid: React.FC<ExperienceGridProps> = ({ 
  className = '', 
  experiences = [] 
}) => {
  // Mock data matching Figma design
  const mockExperiences: Experience[] = [
    {
      id: '1',
      title: 'Lagos VIP Nightlife Experience',
      description: 'Exclusive access to Lagos\' most prestigious clubs and lounges with personal security and luxury',
      image: '/images/placeholder.svg',
      price: '$1,200 per person',
      rating: 4.9,
      reviewCount: 192,
      features: ['VIP Access', 'Security included', '+1 more'],
      location: 'Victoria Island, Lagos',
      duration: '6-8 hours',
      groupSize: 'Up to 8'
    },
    {
      id: '2',
      title: 'Abuja Cultural Heritage Journey',
      description: 'Private guided exploration of Nigeria\'s capital with visits to cultural centers, art galleries, and traditional',
      image: '/images/placeholder.svg',
      price: '$1,200 per person',
      rating: 4.9,
      reviewCount: 192,
      features: ['VIP Access', 'Security included', '+1 more'],
      location: 'Federal Capital Territory',
      duration: '6-8 hours',
      groupSize: 'Up to 8'
    },
    {
      id: '3',
      title: 'Calabar Beach Resort Luxury Escape',
      description: 'Exclusive beachfront accommodations with private chef services, water sports, and spa treatments.',
      image: '/images/placeholder.svg',
      price: '$1,200 per person',
      rating: 4.9,
      reviewCount: 192,
      features: ['VIP Access', 'Security included', '+1 more'],
      location: 'Calabar, Cross River State',
      duration: '6-8 hours',
      groupSize: 'Up to 8'
    },
    {
      id: '4',
      title: 'Private Chef Culinary Journey',
      description: 'Authentic Nigerian cuisine prepared by renowned chefs with cooking classes and wine pairings.',
      image: '/images/placeholder.svg',
      price: '$1,200 per person',
      rating: 4.9,
      reviewCount: 192,
      features: ['VIP Access', 'Security included', '+1 more'],
      location: 'Lagos & Abuja',
      duration: '6-8 hours',
      groupSize: 'Up to 8'
    },
    {
      id: '5',
      title: 'Luxury Safari Adventure',
      description: 'Exclusive wildlife experience in Nigeria\'s premier game reserves with luxury camping and expert',
      image: '/images/placeholder.svg',
      price: '$1,200 per person',
      rating: 4.9,
      reviewCount: 192,
      features: ['VIP Access', 'Security included', '+1 more'],
      location: 'Yankari Game Reserve',
      duration: '6-8 hours',
      groupSize: 'Up to 8'
    },
    {
      id: '6',
      title: 'Exclusive Art & Fashion Tour',
      description: 'Behind-the-scenes access to Nigeria\'s thriving art and fashion scene with private studio visits.',
      image: '/images/placeholder.svg',
      price: '$1,200 per person',
      rating: 4.9,
      reviewCount: 192,
      features: ['VIP Access', 'Security included', '+1 more'],
      location: 'Lagos',
      duration: '6-8 hours',
      groupSize: 'Up to 8'
    }
  ]

  const displayExperiences = experiences.length > 0 ? experiences : mockExperiences

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {displayExperiences.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </div>
  )
}

export default ExperienceGrid
