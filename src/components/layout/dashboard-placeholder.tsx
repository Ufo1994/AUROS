import { ArrowRight, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface DashboardPlaceholderProps {
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  cta: string
}

export function DashboardPlaceholder({ eyebrow, title, description, bullets, cta }: DashboardPlaceholderProps) {
  return (
    <div className="space-y-6">
      <div className="signal-surface rounded-[32px] p-8">
        <Badge variant="cyan" className="mb-5">
          <Sparkles className="h-3.5 w-3.5" />
          {eyebrow}
        </Badge>
        <h1 className="signal-heading text-4xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-text-secondary">{description}</p>
        <Button variant="primary" size="lg" className="mt-8">
          {cta}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {bullets.map((bullet) => (
          <Card key={bullet} className="rounded-[26px]">
            <CardHeader>
              <CardTitle className="text-lg">{bullet}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-text-secondary">
              This section is scaffolded and ready for the next feature implementation pass.
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
