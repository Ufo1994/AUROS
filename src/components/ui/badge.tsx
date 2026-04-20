import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs',
  {
    variants: {
      variant: {
        default: 'border-white/10 bg-white/5 text-text-secondary',
        sapphire: 'border-accent-secondary/25 bg-accent-secondary/10 text-[#B89CFF]',
        'sapphire-solid': 'border-accent-secondary/30 bg-accent-secondary text-white',
        cyan: 'border-accent-primary/25 bg-accent-primary/10 text-accent-primary',
        success: 'border-accent-success/25 bg-accent-success/10 text-accent-success',
        warning: 'border-accent-warning/25 bg-accent-warning/10 text-accent-warning',
        danger: 'border-accent-danger/25 bg-accent-danger/10 text-accent-danger',
        outline: 'border-white/12 bg-transparent text-text-primary',
      },
      size: {
        sm: 'px-2 py-0.5 text-[11px]',
        md: 'px-2.5 py-1 text-xs',
        lg: 'px-3 py-1.5 text-sm',
      },
      pulse: {
        true: 'animate-pulse-citation',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      pulse: false,
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, pulse, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant, size, pulse }), className)} {...props} />
  )
)

Badge.displayName = 'Badge'

export { Badge, badgeVariants }
