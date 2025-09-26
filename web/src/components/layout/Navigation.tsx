import React from 'react'
import Link from 'next/link'

interface NavigationProps {
  className?: string
}

const Navigation: React.FC<NavigationProps> = ({ className = '' }) => {
  const navItems = [
    { label: 'Experiences', href: '/experiences' },
    { label: 'Destinations', href: '/destinations' },
  ]

  return (
    <nav className={`flex items-center space-x-6 ${className}`}>
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="text-sm font-medium text-gray-700 hover:text-primary transition-colors duration-200"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

export default Navigation
