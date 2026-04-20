import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-bg-base px-6 py-12">
      <div className="mx-auto max-w-xl">
        <div className="signal-surface rounded-[32px] p-8 lg:p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-accent-primary/10 text-accent-primary">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <p className="signal-heading text-3xl">Reset password</p>
              <p className="mt-1 text-sm text-text-secondary">Send a secure recovery link to your workspace email.</p>
            </div>
          </div>

          <Input type="email" placeholder="name@company.com" />

          <Button variant="primary" size="lg" className="mt-6 w-full">
            Send recovery link
          </Button>

          <p className="mt-6 text-sm text-text-secondary">
            Back to{' '}
            <Link href="/login" className="text-accent-primary hover:underline">
              sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
