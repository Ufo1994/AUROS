'use client'

import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

interface SparklinePoint {
  value: number
}

interface MetricCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: number
  trendLabel?: string
  platform?: 'chatgpt' | 'claude' | 'perplexity' | 'gemini' | 'all'
  sparkline?: SparklinePoint[]
  loading?: boolean
  className?: string
  pulse?: boolean
  variant?: 'sapphire' | 'cyan' | 'success' | 'warning'
}

const platformColors: Record<NonNullable<MetricCardProps['platform']>, string> = {
  chatgpt: '#10B981',
  claude: '#F59E0B',
  perplexity: '#00E5FF',
  gemini: '#7C3AED',
  all: '#00E5FF',
}

function MiniSparkline({ data, color }: { data: SparklinePoint[]; color: string }) {
  if (!data.length) return null

  const max = Math.max(...data.map((point) => point.value))
  const min = Math.min(...data.map((point) => point.value))
  const range = max - min || 1

  const points = data
    .map((point, index) => {
      const x = (index / Math.max(data.length - 1, 1)) * 88
      const y = 30 - ((point.value - min) / range) * 24
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg width="88" height="32" viewBox="0 0 88 32" className="opacity-90">
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  )
}

export function MetricCard({
  label,
  value,
  unit,
  trend,
  trendLabel,
  platform,
  sparkline,
  loading = false,
  className,
  pulse = false,
  variant = 'cyan',
}: MetricCardProps) {
  if (loading) {
    return (
      <div className={cn('signal-surface rounded-[24px] p-6', className)}>
        <Skeleton className="mb-4 h-3 w-24" />
        <Skeleton className="mb-4 h-10 w-28" />
        <Skeleton className="h-3 w-32" />
      </div>
    )
  }

  const accentByVariant = {
    sapphire: 'text-accent-secondary',
    cyan: 'text-accent-primary',
    success: 'text-accent-success',
    warning: 'text-accent-warning',
  }[variant]

  const accentColor = platform ? platformColors[platform] : variant === 'sapphire' ? '#7C3AED' : '#00E5FF'
  const isPositive = typeof trend === 'number' ? trend >= 0 : undefined

  return (
    <div className={cn('signal-surface signal-card-hover rounded-[24px] p-6', className)}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-text-muted">{label}</p>
          <div className="mt-4 flex items-end gap-2">
            <span className={cn('signal-kpi', accentByVariant, pulse && 'animate-pulse-citation rounded-xl px-1')}>
              {value}
            </span>
            {unit ? <span className="pb-1 text-sm text-text-secondary">{unit}</span> : null}
          </div>
        </div>
        {sparkline ? <MiniSparkline data={sparkline} color={accentColor} /> : null}
      </div>

      <div className="flex items-center justify-between gap-4">
        {typeof trend === 'number' ? (
          <Badge variant={isPositive ? 'success' : 'warning'} size="sm">
            {isPositive ? '+' : '-'}
            {Math.abs(trend)}%
          </Badge>
        ) : (
          <span className="text-sm text-text-muted">No trend yet</span>
        )}
        {trendLabel ? <span className="text-sm text-text-secondary">{trendLabel}</span> : null}
      </div>
    </div>
  )
}
