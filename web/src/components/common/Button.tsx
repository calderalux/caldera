import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-pill font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-gradient-primary text-white hover:scale-105 hover:shadow-glow active:scale-95',
        secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200 active:scale-95',
        outline: 'border-2 border-primary text-primary hover:bg-primary hover:!text-white active:scale-95 transition-colors duration-200',
        ghost: 'text-primary hover:bg-primary/10 active:scale-95',
        accent: 'bg-accent text-white hover:bg-accent/80 hover:scale-105 active:scale-95',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-6 px-3 text-xs',
        default: 'h-6 px-4 text-sm',
        lg: 'h-8 px-4 text-base',
        icon: 'h-6 w-8',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export default Button
