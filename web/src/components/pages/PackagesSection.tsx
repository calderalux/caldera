import React from 'react'
import PackageCard from '../cards/PackageCard'
import Button from '../common/Button'
import { ArrowRight } from 'lucide-react'

interface Package {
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

interface PackagesSectionProps {
  className?: string
  packages?: Package[]
}

const PackagesSection: React.FC<PackagesSectionProps> = ({ 
  className = '', 
  packages = [] 
}) => {
  const defaultPackages: Package[] = [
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

  const displayPackages = packages.length > 0 ? packages : defaultPackages

  return (
    <section className={`py-16 bg-white ${className}`}>
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-h2 text-gray-900 mb-4">
            Featured Experiences
          </h2>
          <p className="text-body text-gray-600 max-w-3xl mx-auto">
            Discover our most popular and exclusive packages designed to showcase the best of Nigeria with luxury and comfort.
          </p>
        </div>
        
        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayPackages.map((pkg) => (
            <PackageCard key={pkg.id} package={pkg} />
          ))}
        </div>
        
        {/* CTA Button */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            More experiences
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default PackagesSection
