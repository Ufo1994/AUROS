'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ShieldCheck } from 'lucide-react'

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 lg:p-6"
    >
      <div className="glass flex h-14 w-full max-w-7xl items-center justify-between rounded-full px-6 lg:px-8">
        {/* Brand */}
        <Link 
          href="/" 
          className="flex items-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sapphire-500 shadow-[var(--glow-sapphire-sm)]">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-display-lg bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-xl font-bold tracking-tight text-transparent">
            ÄUROS
          </span>
        </Link>

        {/* Links */}
        <div className="hidden items-center gap-8 md:flex">
          {['Features', 'Intelligence', 'Network', 'Pricing'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-label-sm text-neutral-400 transition-colors hover:text-cyan-400"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-label-sm text-neutral-400 transition-colors hover:text-white sm:block">
            Sign In
          </Link>
          <Button 
            className="auros-glow rounded-full px-6 text-label-sm font-semibold"
            variant="default"
            size="sm"
          >
            Launch Dashboard
          </Button>
        </div>
      </div>
    </motion.nav>
  )
}
