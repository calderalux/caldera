import React from 'react'
import Logo from './Logo'
import Navigation from './Navigation'
import SearchBar from './SearchBar'
import HeaderCTA from './HeaderCTA'

interface HeaderProps {
  className?: string
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  return (
    <header className={`sticky top-0 z-50 w-full bg-white border-b border-gray-100 ${className}`}>
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-auto">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>
          
          {/* Search Bar - Centered */}
          <div className="flex-1 max-w-lg mx-8">
            <SearchBar />
          </div>
          
          {/* Navigation and CTA */}
          <div className="flex items-center space-x-6">
            <Navigation />
            <HeaderCTA />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
