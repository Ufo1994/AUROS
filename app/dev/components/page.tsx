import { BarChart3, Check, Download, Globe, RefreshCw, Sparkles } from 'lucide-react'
import { MetricCard } from '@/components/charts/MetricCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'

const sparkline = [{ value: 42 }, { value: 46 }, { value: 49 }, { value: 58 }, { value: 63 }, { value: 71 }, { value: 78 }]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-5">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl text-text-primary">{title}</h2>
        <Separator className="flex-1" />
      </div>
      {children}
    </section>
  )
}

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-bg-base px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="signal-surface rounded-[32px] p-8">
          <Badge variant="cyan" className="mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            ÄUROS design system
          </Badge>
          <h1 className="signal-heading text-5xl">Signal Intelligence component preview</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-text-secondary">
            Core UI primitives for marketing, dashboard analytics, generation status, and operator workflows.
          </p>
        </div>

        <Section title="Buttons and badges">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-[28px]">
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>Primary CTA, secondary surface action, and outline utility states.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button variant="primary">Generate content</Button>
                <Button variant="secondary">Open dashboard</Button>
                <Button variant="outline">Connect store</Button>
                <Button variant="ghost">Cancel</Button>
                <Button variant="danger">Delete run</Button>
                <Button variant="cyan">
                  <RefreshCw className="h-4 w-4" />
                  Refresh metrics
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-[28px]">
              <CardHeader>
                <CardTitle>Badges</CardTitle>
                <CardDescription>Semantic status badges used in product tables and pipeline views.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Badge variant="cyan">Live</Badge>
                <Badge variant="sapphire">Queued</Badge>
                <Badge variant="success">Published</Badge>
                <Badge variant="warning">Decay alert</Badge>
                <Badge variant="danger">Failed</Badge>
                <Badge variant="outline">Draft</Badge>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section title="Metric cards">
          <div className="grid gap-4 xl:grid-cols-4">
            <MetricCard label="Total citations" value="12,847" trend={18.4} trendLabel="vs last month" sparkline={sparkline} />
            <MetricCard label="Citation rate" value="84.3" unit="%" trend={6.2} trendLabel="cross-platform" sparkline={sparkline} />
            <MetricCard label="Share of voice" value="31.7" unit="%" trend={4.1} trendLabel="brand vs competitors" sparkline={sparkline} variant="sapphire" />
            <MetricCard label="Decay alerts" value="7" trend={-2.0} trendLabel="waiting review" variant="warning" />
          </div>
        </Section>

        <Section title="Forms and loading states">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-[28px]">
              <CardHeader>
                <CardTitle>Form inputs</CardTitle>
                <CardDescription>Input treatments for domains, prompts, and search flows.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="https://store.example.com" prefix={<Globe className="h-4 w-4" />} />
                <Input placeholder="Search 2,340 SKU" prefix={<BarChart3 className="h-4 w-4" />} />
                <Input type="password" placeholder="Enter API secret" />
              </CardContent>
            </Card>

            <Card className="rounded-[28px]">
              <CardHeader>
                <CardTitle>Loading and progress</CardTitle>
                <CardDescription>Used in generation and import flows.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm text-text-secondary">
                    <span>Generation run</span>
                    <span className="signal-mono">78%</span>
                  </div>
                  <Progress value={78} variant="cyan" />
                </div>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-12 w-full rounded-[18px]" />
                  <Skeleton className="h-12 w-full rounded-[18px]" />
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section title="Empty and workflow states">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-[28px]">
              <CardHeader>
                <CardTitle>Empty state</CardTitle>
                <CardDescription>Used for product import and inactive monitoring screens.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center rounded-[24px] border border-dashed border-white/10 bg-white/[0.02] py-14 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-accent-primary/10 text-accent-primary">
                  <Download className="h-6 w-6" />
                </div>
                <p className="text-xl text-text-primary">No product catalog imported</p>
                <p className="mt-3 max-w-sm text-sm leading-7 text-text-secondary">
                  Import from CSV, Excel, WooCommerce, or Shopify to begin generating AI-optimized assets.
                </p>
                <Button variant="primary" className="mt-6">
                  Start import
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-[28px]">
              <CardHeader>
                <CardTitle>Generation workflow</CardTitle>
                <CardDescription>Per-output progress with reviewable status labels.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  ['Product description', 'Passed', 'success'],
                  ['FAQ block', 'Passed', 'success'],
                  ['Schema.org JSON-LD', 'Generating', 'cyan'],
                  ['Comparison page', 'Queued', 'sapphire'],
                ].map(([label, status, variant]) => (
                  <div key={label} className="flex items-center justify-between rounded-[20px] border border-white/6 bg-white/[0.02] px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-primary/10 text-accent-primary">
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-text-primary">{label}</span>
                    </div>
                    <Badge variant={variant as 'success' | 'cyan' | 'sapphire'}>{status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </Section>
      </div>
    </div>
  )
}
