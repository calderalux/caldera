import React from 'react'
import { ChevronDown } from 'lucide-react'

interface ResultsCounterProps {
  className?: string
  count?: number
}

const ResultsCounter: React.FC<ResultsCounterProps> = ({ 
  className = '', 
  count = 6 
}) => {
  return (
    <div className={`flex items-center justify-center lg:justify-end gap-4 ${className}`}>
      <p className="text-body text-text-secondary">
        <span className="font-semibold text-text-primary">{count}</span> experiences found
      </p>
      
      <button className="flex items-center gap-1 px-3 py-1 rounded-pill bg-white border border-secondary text-sm text-secondary hover:bg-secondary/5 transition-colors duration-200">
        Most popular
        <ChevronDown className="h-3 w-3" />
      </button>
    </div>
  )
}

export default ResultsCounter
