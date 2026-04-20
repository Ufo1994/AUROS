'use client'

import { Bell, Command, Search } from 'lucide-react'
import { usePathname } from 'next/navigation'

export function Header() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)
  const title = segments.at(-1) ?? 'overview'

  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[rgba(10,11,13,0.86)] px-5 py-4 backdrop-blur-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-text-muted">Dashboard</p>
          <h1 className="mt-2 capitalize text-2xl text-text-primary">{title.replace('-', ' ')}</h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-text-secondary">
            <Search className="h-4 w-4" />
            <span>Search products, runs, prompts</span>
            <span className="ml-auto flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-xs">
              <Command className="h-3 w-3" />
              K
            </span>
          </div>

          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-secondary"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-accent-primary" />
          </button>
        </div>
      </div>
    </header>
  )
}
