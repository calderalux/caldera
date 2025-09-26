import React from 'react'
import PlanningForm from './PlanningForm'
import StatsGrid from '../common/StatsGrid'

interface PlanningSectionProps {
  className?: string
}

const PlanningSection: React.FC<PlanningSectionProps> = ({ className = '' }) => {
  return (
    <section className={`py-20 bg-bg-2 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-h2 text-text-primary mb-4">
            Plan Your Perfect Nigerian Adventure
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Our seamless travel wizard will help you create your dream trip with personalized recommendations and expert guidance.
          </p>
        </div>
        
        {/* Planning Form */}
        <PlanningForm />
        
        {/* Statistics */}
        <StatsGrid />
      </div>
    </section>
  )
}

export default PlanningSection
