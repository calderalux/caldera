import React from 'react'
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  className?: string
}

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  className = '' 
}) => {
  return (
    <div className={`text-center ${className}`}>
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <h3 className="font-heading text-h6 font-semibold text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-body text-text-secondary">
        {description}
      </p>
    </div>
  )
}

export default FeatureCard
