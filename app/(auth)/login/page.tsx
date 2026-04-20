'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function LoginPage() {
  const [isLoading, setIsLoading] = React.useState(false)

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)

    window.setTimeout(() => {
      setIsLoading(false)
    }, 900)
  }

  return (
    <div className="min-h-screen bg-bg-base px-6 py-12">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl items-center">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_480px]">
          <div className="hidden lg:block">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.32em] text-text-muted">ÄUROS</p>
              <h1 className="signal-heading mt-5 text-6xl leading-[0.95]">
                Step into the workspace where AI visibility is measured, not guessed.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-text-secondary">
                Review citation signals, monitor decay, and launch generation flows across your ecommerce catalog.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ['84.3%', 'citation rate'],
                  ['31.7%', 'share of voice'],
                  ['7 alerts', 'decay warnings'],
                ].map(([value, label]) => (
                  <div key={label} className="signal-surface rounded-[24px] p-5">
                    <p className="signal-kpi">{value}</p>
                    <p className="mt-2 text-sm text-text-secondary">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="signal-surface rounded-[32px] p-8 lg:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-accent-primary/10 text-accent-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="signal-heading text-3xl">Welcome back to ÄUROS</p>
                <p className="mt-1 text-sm text-text-secondary">Signal Intelligence for AI visibility teams.</p>
              </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-[0.28em] text-text-muted">
                  Email
                </label>
                <Input id="email" type="email" placeholder="name@company.com" disabled={isLoading} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-xs uppercase tracking-[0.28em] text-text-muted">
                    Password
                  </label>
                  <Link href="/reset-password" className="text-sm text-accent-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input id="password" type="password" placeholder="Enter your password" disabled={isLoading} />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full" loading={isLoading}>
                Access dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="my-8 signal-section-line" />

            <div className="grid gap-3 sm:grid-cols-2">
              <Button variant="secondary" size="lg" disabled={isLoading}>
                <Mail className="h-4 w-4" />
                Continue with email
              </Button>
              <Button variant="outline" size="lg" disabled={isLoading}>
                Request agency access
              </Button>
            </div>

            <p className="mt-8 text-sm text-text-secondary">
              Need an account?{' '}
              <Link href="/signup" className="text-accent-primary hover:underline">
                Create workspace
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
