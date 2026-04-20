import { cn } from '@/lib/utils'

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-md animate-shimmer',
        'bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.04)_100%)]',
        'bg-[length:200%_100%]',
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
