import React from 'react'
import { Shield, Lock, Calendar, Globe } from 'lucide-react'
import FeatureCard from '../common/FeatureCard'
import StatsGrid from '../common/StatsGrid'

interface TrustSectionProps {
  className?: string
}

const TrustSection: React.FC<TrustSectionProps> = ({ className = '' }) => {
  const features = [
    {
      icon: Shield,
      title: 'Guaranteed best price',
      description: 'We ensure you get the best value for your money with our price guarantee policy.'
    },
    {
      icon: Lock,
      title: 'Secure payment',
      description: 'Your payments are protected with bank-level security and encryption.'
    },
    {
      icon: Calendar,
      title: 'Flexible booking',
      description: 'Change or cancel your bookings with ease up to 24 hours before travel.'
    },
    {
      icon: Globe,
      title: '24/7 support',
      description: 'Our dedicated support team is available around the clock to assist you.'
    }
  ]

  return (
    <section className={`py-20 bg-bg-1 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-h2 text-text-primary mb-4">
            Your trusted partner for luxury Nigerian experiences
          </h2>
          <p className="text-body text-text-secondary max-w-3xl mx-auto">
            We ensure you have the best experience possible. Our team is dedicated to providing you with reliable and unforgettable trips that exceed your expectations.
          </p>
        </div>
        
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
        
        {/* Statistics */}
        <StatsGrid />
      </div>
    </section>
  )
}

export default TrustSection
