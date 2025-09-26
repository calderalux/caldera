import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface LogoProps {
  className?: string
}

const Logo: React.FC<LogoProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {/* Logo Sample 1 */}
      <Link href="/" className="flex items-center group">
      <Image
            src="/images/logo-sample1.png"
            alt="Expajo Logo Sample 1"
            width={100}
            height={100}
            className="object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
      </Link>
    </div>
  )
}

export default Logo
