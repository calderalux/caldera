import React from 'react'

interface HeroHeadlineProps {
  className?: string
}

const HeroHeadline: React.FC<HeroHeadlineProps> = ({ className = '' }) => {
  return (
    <h1 className={`font-heading text-h1 text-text-primary mb-6 ${className}`}>
      Curated Nigerian Experiences
    </h1>
  )
}

export default HeroHeadline
