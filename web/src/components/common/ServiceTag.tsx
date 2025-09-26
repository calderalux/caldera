import React from 'react'
import { cn } from '@/lib/cn'

interface ServiceTagProps {
  name: string
  count: number
  onClick?: () => void
  className?: string
  active?: boolean
}

const ServiceTag: React.FC<ServiceTagProps> = ({ 
  name, 
  count, 
  onClick, 
  className = '', 
  active = false 
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 px-6 py-3 rounded-pill font-medium text-body transition-all duration-200 hover:scale-105',
        active
          ? 'bg-primary text-white shadow-glow'
          : 'bg-bg-2 text-text-secondary hover:bg-gray-100 border border-gray-200',
        className
      )}
    >
      <span>{name}</span>
      <span className="text-caption bg-white/20 px-2 py-1 rounded-full">
        {count}
      </span>
    </button>
  )
}

export default ServiceTag
