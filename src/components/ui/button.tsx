'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md border text-sm font-medium transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'border-accent-primary/20 bg-accent-primary text-black hover:-translate-y-0.5 hover:shadow-glow-cyan',
        primary:
          'border-accent-primary/20 bg-accent-primary text-black hover:-translate-y-0.5 hover:shadow-glow-cyan',
        secondary:
          'border-white/10 bg-bg-surface text-text-primary hover:border-white/15 hover:bg-bg-elevated',
        outline:
          'border-accent-primary/25 bg-transparent text-accent-primary hover:bg-accent-primary/8',
        ghost:
          'border-transparent bg-transparent text-text-secondary hover:bg-white/5 hover:text-text-primary',
        danger:
          'border-accent-danger/30 bg-accent-danger/10 text-accent-danger hover:bg-accent-danger/16',
        cyan:
          'border-accent-primary/25 bg-accent-primary/8 text-accent-primary hover:bg-accent-primary/14',
      },
      size: {
        xs: 'h-8 px-3 text-xs',
        sm: 'h-9 px-4 text-sm',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-5 text-sm',
        xl: 'h-14 px-6 text-base',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size }), className)}
          {...props}
        >
          {children}
        </Comp>
      )
    }

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : null}
        {children}
      </Comp>
    )
  }
)

Button.displayName = 'Button'

export { Button, buttonVariants }
