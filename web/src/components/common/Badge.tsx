import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-caption font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white hover:bg-primary/80',
        accent: 'bg-accent text-white hover:bg-accent/80',
        outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
        secondary: 'bg-gray-100 text-text-secondary hover:bg-gray-200',
        success: 'bg-success text-white hover:bg-success/80',
        warning: 'bg-warning text-white hover:bg-warning/80',
        error: 'bg-error text-white hover:bg-error/80',
      },
      size: {
        sm: 'px-2 py-0.5 text-caption-sm',
        default: 'px-3 py-1 text-caption',
        lg: 'px-4 py-1.5 text-body-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge: React.FC<BadgeProps> = ({ className, variant, size, ...props }) => {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export default Badge
