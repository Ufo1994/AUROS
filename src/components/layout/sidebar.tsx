'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Package,
  PanelsTopLeft,
  Send,
  Settings,
  Sparkles,
  Upload,
  WandSparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const navItems = [
  { label: 'Overview', href: '/overview', icon: PanelsTopLeft },
  { label: 'Products', href: '/products', icon: Package },
  { label: 'Generate', href: '/generate', icon: WandSparkles },
  { label: 'Publish', href: '/publish', icon: Upload },
  { label: 'Distribute', href: '/distribute', icon: Send },
  { label: 'Monitor', href: '/monitor', icon: Activity },
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Billing', href: '/billing', icon: CreditCard },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <aside
      className={cn(
        'hidden h-screen flex-col border-r border-white/6 bg-[rgba(17,19,24,0.9)] px-3 py-4 backdrop-blur-xl md:flex',
        collapsed ? 'w-[84px]' : 'w-[240px]'
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-2 px-2">
        <div className={cn('overflow-hidden', collapsed && 'sr-only')}>
          <p className="signal-heading text-xl">ÄUROS</p>
          <p className="text-[11px] uppercase tracking-[0.28em] text-text-muted">AI Visibility</p>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-text-secondary"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      <div className="mb-4 rounded-[20px] border border-white/6 bg-white/[0.02] p-3">
        <p className={cn('text-xs uppercase tracking-[0.28em] text-text-muted', collapsed && 'sr-only')}>Organization</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-primary/10 text-accent-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-sm text-text-primary">Northwind Commerce</p>
              <p className="truncate text-xs text-text-secondary">Agency workspace</p>
            </div>
          ) : null}
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = pathname?.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-[18px] px-3 py-3 text-sm transition-colors',
                active ? 'bg-accent-primary/10 text-accent-primary' : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
              )}
            >
              <item.icon className="h-4.5 w-4.5 shrink-0" />
              {!collapsed ? <span>{item.label}</span> : null}
            </Link>
          )
        })}
      </nav>

      <div className="mt-4 rounded-[20px] border border-accent-primary/10 bg-accent-primary/[0.04] p-3">
        {!collapsed ? (
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-text-primary">Agency plan</p>
              <Badge variant="cyan" size="sm">
                Active
              </Badge>
            </div>
            <p className="text-xs leading-6 text-text-secondary">12 organizations, visibility monitoring, and publish workflows enabled.</p>
            <Button variant="outline" size="sm" className="mt-3 w-full">
              Manage plan
            </Button>
          </>
        ) : (
          <div className="flex justify-center">
            <Badge variant="cyan" size="sm">
              Pro
            </Badge>
          </div>
        )}
      </div>
    </aside>
  )
}
