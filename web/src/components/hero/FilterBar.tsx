'use client'

import React, { useState } from 'react'

interface FilterBarProps {
  className?: string
}

const FilterBar: React.FC<FilterBarProps> = ({ className = '' }) => {
  const [activeFilter, setActiveFilter] = useState('All experiences')
  
  const filters = [
    'All experiences',
    'Nightlife',
    'Culture',
    'Beach resort',
    'Culinary',
    'Art & Fashion'
  ]

  return (
    <div className={`flex-1 ${className}`}>
      <div className="flex flex-wrap justify-center lg:justify-start gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-pill font-medium text-sm whitespace-nowrap transition-all duration-200 ${
              activeFilter === filter
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterBar
