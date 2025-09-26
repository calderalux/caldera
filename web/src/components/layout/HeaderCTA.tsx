import React from 'react'
import Link from 'next/link'

interface HeaderCTAProps {
  className?: string
}

const HeaderCTA: React.FC<HeaderCTAProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <Link
        href="/start-planning"
        className="px-4 py-2 bg-gradient-primary text-white font-medium rounded-pill hover:scale-105 hover:shadow-luxury transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
      >
        Start Planning
      </Link>
    </div>
  )
}

export default HeaderCTA
