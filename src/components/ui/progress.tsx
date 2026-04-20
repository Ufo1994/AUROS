'use client'

import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

interface ProgressProps extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  variant?: 'sapphire' | 'cyan' | 'success' | 'warning' | 'danger'
  showLabel?: boolean
}

const trackClass: Record<NonNullable<ProgressProps['variant']>, string> = {
  sapphire: 'bg-accent-secondary',
  cyan: 'bg-accent-primary',
  success: 'bg-accent-success',
  warning: 'bg-accent-warning',
  danger: 'bg-accent-danger',
}

const Progress = React.forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, ProgressProps>(
  ({ className, value, variant = 'cyan', showLabel = false, ...props }, ref) => (
    <div className="flex items-center gap-3">
      <ProgressPrimitive.Root
        ref={ref}
        className={cn('relative h-2 w-full overflow-hidden rounded-full bg-white/8', className)}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className={cn('h-full w-full flex-1 rounded-full transition-all duration-500', trackClass[variant])}
          style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
        />
      </ProgressPrimitive.Root>
      {showLabel ? <span className="signal-mono w-10 text-right text-xs text-text-secondary">{value}%</span> : null}
    </div>
  )
)

Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
