import React from 'react'

interface HeroSubtextProps {
  className?: string
}

const HeroSubtext: React.FC<HeroSubtextProps> = ({ className = '' }) => {
  return (
    <p className={`text-body text-text-secondary max-w-3xl mx-auto mb-8 ${className}`}>
      From vibrant nightlife to cultural immersion, discover handpicked experiences that showcase the best of Nigeria with luxury and safety guaranteed.
    </p>
  )
}

export default HeroSubtext
