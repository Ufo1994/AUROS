import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-bg-base px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="signal-surface rounded-[32px] p-8 lg:p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-accent-primary/10 text-accent-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="signal-heading text-3xl">Create an ÄUROS workspace</p>
              <p className="mt-1 text-sm text-text-secondary">Start with a team, catalog, and AI visibility baseline.</p>
            </div>
          </div>

          <div className="grid gap-4">
            <Input placeholder="Company name" />
            <Input type="email" placeholder="Work email" />
            <Input placeholder="Workspace slug" />
          </div>

          <Button variant="primary" size="lg" className="mt-6 w-full">
            Request access
            <ArrowRight className="h-4 w-4" />
          </Button>

          <p className="mt-6 text-sm text-text-secondary">
            Already have access?{' '}
            <Link href="/login" className="text-accent-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
