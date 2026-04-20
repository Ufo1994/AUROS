'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-neutral-950 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-display-lg bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
            ÄUROS
          </span>
          <span className="text-body-sm text-neutral-600">© 2026 AI Visibility Intelligence.</span>
        </div>

        <div className="flex gap-8">
          {['Docs', 'Privacy', 'Status', 'Twitter'].map((item) => (
            <Link
              key={item}
              href="/"
              className="text-label-sm text-neutral-500 transition-colors hover:text-white"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
