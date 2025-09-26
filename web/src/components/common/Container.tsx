import React from 'react'
import { cn } from '@/lib/cn'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
}

const Container: React.FC<ContainerProps> = ({ 
  children, 
  className = '', 
  as: Component = 'div' 
}) => {
  return (
    <Component className={cn('w-full px-6 sm:px-8 lg:px-12 xl:px-16', className)}>
      {children}
    </Component>
  )
}

export default Container
