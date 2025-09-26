import React from 'react'
import { Star, Users, Shield, Clock } from 'lucide-react'

interface TrustIndicatorsProps {
  className?: string
}

const TrustIndicators: React.FC<TrustIndicatorsProps> = ({ className = '' }) => {
  const indicators = [
    { icon: Star, value: '4.9', label: 'from 2,000+ reviews', color: 'text-secondary' },
    { icon: Users, value: '10,000+', label: 'travelers', color: 'text-secondary' },
    { icon: Shield, value: '200+', label: 'curated experiences', color: 'text-secondary' },
  ]

  return (
    <div className={`flex flex-wrap justify-center gap-6 mb-8 ${className}`}>
      {indicators.map((indicator, index) => {
        const IconComponent = indicator.icon
        return (
          <div key={index} className="flex items-center gap-2">
            <IconComponent className={`h-4 w-4 ${indicator.color}`} />
            <span className="text-body text-text-secondary">
              <span className="font-semibold text-text-primary">{indicator.value}</span> {indicator.label}
            </span>
            {index < indicators.length - 1 && (
              <span className="text-text-secondary mx-2">•</span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default TrustIndicators
