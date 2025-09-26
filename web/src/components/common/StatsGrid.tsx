import React from 'react'

interface Stat {
  value: string
  label: string
  icon?: React.ReactNode
}

interface StatsGridProps {
  className?: string
  stats?: Stat[]
}

const StatsGrid: React.FC<StatsGridProps> = ({ 
  className = '', 
  stats = [] 
}) => {
  const defaultStats: Stat[] = [
    { value: '200+', label: 'Unique Tours' },
    { value: '4.9', label: 'Average Rating' },
    { value: '100%', label: 'Safety Rate' },
    { value: '24/7', label: 'Support Team' },
  ]

  const displayStats = stats.length > 0 ? stats : defaultStats

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 ${className}`}>
      {displayStats.map((stat, index) => (
        <div key={index} className="text-center">
          <div className="font-heading text-h3 font-bold text-primary mb-2">
            {stat.value}
          </div>
          <div className="text-body text-text-secondary">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsGrid
