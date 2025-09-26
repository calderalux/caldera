import React from 'react'
import TestimonialCard from './TestimonialCard'
import Carousel from '../common/Carousel'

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

interface TestimonialsSectionProps {
  className?: string
  testimonials?: Testimonial[]
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ 
  className = '', 
  testimonials = [] 
}) => {
  const defaultTestimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      location: 'New York, USA',
      experience: 'Lagos Nightlife Experience',
      rating: 5,
      quote: 'Absolutely incredible experience! The nightlife in Lagos is unmatched. Our guide was knowledgeable and made sure we had the best time. Highly recommend!',
      avatar: '/images/placeholder.svg',
      verified: true
    },
    {
      id: '2',
      name: 'Michael Chen',
      location: 'Toronto, Canada',
      experience: 'Abuja Cultural Tour',
      rating: 5,
      quote: 'The cultural tour was eye-opening. We learned so much about Nigerian history and traditions. The museums and markets were fascinating.',
      avatar: '/images/placeholder.svg',
      verified: true
    },
    {
      id: '3',
      name: 'Emma Williams',
      location: 'London, UK',
      experience: 'Calabar Adventure',
      rating: 5,
      quote: 'The adventure package exceeded all expectations. The nature walks were breathtaking and the wildlife encounters were unforgettable.',
      avatar: '/images/placeholder.svg',
      verified: true
    }
  ]

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials

  return (
    <section className={`py-20 bg-bg-2 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-h2 text-text-primary mb-4">
            Loved by Travelers Worldwide
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Read what our satisfied customers have to say about their experiences with Expajo.
          </p>
        </div>
        
        {/* Testimonials Carousel */}
        <Carousel
          className="max-w-6xl mx-auto"
          autoPlay={true}
          autoPlayInterval={5000}
          loop={true}
          showControls={true}
          showDots={true}
        >
          {displayTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </Carousel>
      </div>
    </section>
  )
}

export default TestimonialsSection
