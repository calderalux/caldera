import React from 'react'
import Button from '../common/Button'

interface CTASectionProps {
  className?: string
}

const CTASection: React.FC<CTASectionProps> = ({ className = '' }) => {
  return (
    <section className={`py-20 bg-gradient-primary ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading text-h2 text-white mb-4">
          Ready to Create Your Own Story?
        </h2>
        <p className="text-body text-white/90 mb-8 max-w-2xl mx-auto">
          Join thousands of happy travelers who have explored Nigeria with Expajo. 
          Start planning your unforgettable journey today.
        </p>
        <Button 
          variant="secondary" 
          size="lg"
          className="bg-white text-primary hover:bg-gray-100 hover:scale-105 hover:shadow-glow"
        >
          Start Planning Your Journey
        </Button>
      </div>
    </section>
  )
}

export default CTASection
