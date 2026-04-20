import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}

const baseClass =
  'h-10 w-full rounded-md border border-white/10 bg-bg-surface px-3 text-sm text-text-primary placeholder:text-text-muted transition-colors hover:border-white/15 focus:border-accent-primary/40 focus:outline-none'

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, prefix, suffix, ...props }, ref) => {
    if (!prefix && !suffix) {
      return <input ref={ref} type={type} className={cn(baseClass, className)} {...props} />
    }

    return (
      <div className="relative flex items-center">
        {prefix ? <span className="pointer-events-none absolute left-3 text-text-secondary">{prefix}</span> : null}
        <input
          ref={ref}
          type={type}
          className={cn(baseClass, prefix && 'pl-9', suffix && 'pr-9', className)}
          {...props}
        />
        {suffix ? <span className="absolute right-3 text-text-secondary">{suffix}</span> : null}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
