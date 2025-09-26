import React from 'react'
import HeroHeadline from './HeroHeadline'
import HeroSubtext from './HeroSubtext'
import TrustIndicators from './TrustIndicators'
import FilterBar from './FilterBar'
import ResultsCounter from './ResultsCounter'

interface HeroSectionProps {
  className?: string
}

const HeroSection: React.FC<HeroSectionProps> = ({ className = '' }) => {
  return (
    <section className={`py-12 lg:py-16 bg-white ${className}`}>
      
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center">
          {/* Main Headline */}
          <HeroHeadline />
          
          {/* Subtext */}
          <HeroSubtext />
          
          {/* Trust Indicators */}
          <TrustIndicators />
        </div>
        
        {/* Filter Bar and Results Counter - Same line on desktop, stacked on mobile */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-6 mt-8">
          <FilterBar />
          <ResultsCounter />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
