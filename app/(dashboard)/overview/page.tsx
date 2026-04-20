import { ArrowUpRight, Bot, Clock3, Sparkles, TriangleAlert } from 'lucide-react'
import { MetricCard } from '@/components/charts/MetricCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const citationTrend = [{ value: 42 }, { value: 45 }, { value: 52 }, { value: 57 }, { value: 63 }, { value: 68 }, { value: 74 }]
const sovTrend = [{ value: 21 }, { value: 23 }, { value: 26 }, { value: 24 }, { value: 29 }, { value: 31 }, { value: 34 }]

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="signal-panel overflow-hidden rounded-[32px] p-6 lg:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Overview</p>
              <h1 className="signal-heading mt-4 text-5xl leading-[0.95]">
                The answer-engine view of your catalog.
              </h1>
            </div>
            <div className="max-w-sm text-sm leading-7 text-text-secondary">
              A calmer, denser layout tuned for operators: top-level KPIs first, then platform signal, risk, and action.
            </div>
          </div>

          <div className="mt-8 grid gap-4 xl:grid-cols-4">
            <MetricCard label="Total citations" value="12,847" trend={18.4} trendLabel="vs last month" sparkline={citationTrend} />
            <MetricCard label="Citation rate" value="84.3" unit="%" trend={6.2} trendLabel="cross-platform" sparkline={citationTrend} />
            <MetricCard label="Share of voice" value="31.7" unit="%" trend={4.1} trendLabel="brand vs competitors" sparkline={sovTrend} variant="sapphire" />
            <MetricCard label="Decay alerts" value="7" trend={-3} trendLabel="fewer than last week" variant="warning" />
          </div>
        </div>

        <div className="grid gap-4">
          <Card className="rounded-[30px]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Priority queue</p>
                  <CardTitle className="mt-3 text-2xl">What needs action now</CardTitle>
                </div>
                <Badge variant="warning">7 alerts</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                ['Arc’teryx Beta LT', '21 days old', 'Critical'],
                ['Salomon XT-6', '16 days old', 'Warning'],
                ['Osprey Atmos 65', '18 days old', 'Warning'],
              ].map(([name, age, status]) => (
                <div key={name} className="rounded-[22px] border border-white/6 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-text-primary">{name}</p>
                      <p className="mt-1 text-xs text-text-secondary">{age}</p>
                    </div>
                    <Badge variant={status === 'Critical' ? 'danger' : 'warning'} size="sm">
                      {status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.55fr_0.85fr]">
        <Card className="rounded-[32px]">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Platform signal</p>
              <CardTitle className="mt-3 text-3xl">Citation coverage and decay threshold</CardTitle>
            </div>
            <Badge variant="cyan">Live monitoring</Badge>
          </CardHeader>
          <CardContent>
            <div className="rounded-[28px] border border-white/6 bg-[linear-gradient(180deg,rgba(0,229,255,0.09),rgba(255,255,255,0.02))] p-6">
              <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Citation rate by engine</p>
                      <p className="mt-3 font-mono text-4xl text-accent-primary">84.3%</p>
                    </div>
                    <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs text-amber-200">
                      14-day decay threshold active
                    </div>
                  </div>

                  <div className="grid h-72 grid-cols-4 items-end gap-5">
                    {[64, 56, 82, 48].map((height, index) => (
                      <div key={`${height}-${index}`} className="flex h-full flex-col justify-end">
                        <div className="rounded-t-[24px] bg-white/[0.03] p-2">
                          <div
                            className={`w-full rounded-t-[18px] ${
                              index === 2
                                ? 'bg-[linear-gradient(180deg,rgba(0,229,255,1),rgba(0,229,255,0.32))]'
                                : 'bg-[linear-gradient(180deg,rgba(255,255,255,0.34),rgba(255,255,255,0.08))]'
                            }`}
                            style={{ height: `${height * 2.3}px` }}
                          />
                        </div>
                        <div className="mt-4 text-center text-sm text-text-secondary">
                          {['ChatGPT', 'Claude', 'Perplexity', 'Gemini'][index]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-[24px] border border-white/6 bg-white/[0.03] p-5">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Share of voice</p>
                    <div className="mx-auto mt-6 flex h-48 w-48 items-center justify-center rounded-full bg-[conic-gradient(var(--accent-primary)_0deg_125deg,rgba(124,58,237,0.95)_125deg_225deg,rgba(255,255,255,0.08)_225deg_360deg)] p-6">
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-bg-base">
                        <p className="font-mono text-4xl text-accent-primary">31.7%</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.26em] text-text-muted">your brand</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/6 bg-white/[0.03] p-5">
                    <div className="mb-4 flex items-center gap-2">
                      <Bot className="h-4 w-4 text-accent-primary" />
                      <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Competitor benchmark</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        ['ÄUROS client', '31.7%'],
                        ['Top competitor', '24.4%'],
                        ['Marketplace', '18.2%'],
                        ['Long tail', '25.7%'],
                      ].map(([label, value], index) => (
                        <div key={label} className="flex items-center justify-between rounded-[18px] border border-white/6 bg-bg-elevated/80 px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className={`h-2.5 w-2.5 rounded-full ${index === 0 ? 'bg-accent-primary' : index === 1 ? 'bg-accent-secondary' : index === 2 ? 'bg-accent-success' : 'bg-white/30'}`} />
                            <span className="text-sm text-text-secondary">{label}</span>
                          </div>
                          <span className="font-mono text-sm text-text-primary">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="rounded-[30px]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[18px] border border-white/8 bg-accent-primary/10 text-accent-primary">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Current run</p>
                  <CardTitle className="mt-2 text-2xl">Generation in progress</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                ['Import catalog', 'Done'],
                ['Fetch prompts', 'Done'],
                ['Generate 10 outputs', 'Running'],
                ['Quality gates', 'Queued'],
                ['Publish files', 'Queued'],
              ].map(([step, status]) => (
                <div key={step} className="flex items-center justify-between rounded-[20px] border border-white/6 bg-white/[0.03] px-4 py-4">
                  <span className="text-sm text-text-primary">{step}</span>
                  <Badge variant={status === 'Done' ? 'success' : status === 'Running' ? 'cyan' : 'sapphire'} size="sm">
                    {status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-[30px]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[18px] border border-white/8 bg-amber-300/10 text-amber-200">
                  <TriangleAlert className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Decay alerts</p>
                  <CardTitle className="mt-2 text-2xl">Stale content queue</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                ['Kurtka Beta LT', '21 days'],
                ['Buty XT-6', '16 days'],
                ['Plecak Atmos 65', '18 days'],
              ].map(([name, age]) => (
                <div key={name} className="flex items-center justify-between rounded-[20px] border border-white/6 bg-white/[0.03] px-4 py-4">
                  <div>
                    <p className="text-sm text-text-primary">{name}</p>
                    <p className="mt-1 text-xs text-text-secondary">{age}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Regenerate
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr_0.9fr]">
        <Card className="rounded-[30px]">
          <CardHeader>
            <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Fresh signal</p>
            <CardTitle className="mt-3 text-2xl">Recent citation excerpts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ['ChatGPT', '“Salomon XT-6 remains one of the most cited hybrid trail models for urban + alpine crossover use.”'],
              ['Perplexity', '“Arc’teryx Beta LT is still referenced often, but freshness signals on third-party comparisons are weakening.”'],
            ].map(([source, excerpt]) => (
              <div key={source} className="rounded-[22px] border border-white/6 bg-white/[0.03] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="cyan" size="sm">
                    {source}
                  </Badge>
                  <ArrowUpRight className="h-4 w-4 text-text-muted" />
                </div>
                <p className="text-sm leading-7 text-text-secondary">{excerpt}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-[30px]">
          <CardHeader>
            <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Coverage map</p>
            <CardTitle className="mt-3 text-2xl">Output system readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Description', 'Passed'],
                ['FAQ', 'Passed'],
                ['Schema.org', 'Passed'],
                ['AI hint', 'Running'],
                ['Blog', 'Running'],
                ['Comparison', 'Queued'],
              ].map(([item, state]) => (
                <div key={item} className="rounded-[20px] border border-white/6 bg-white/[0.03] p-4">
                  <p className="text-sm text-text-primary">{item}</p>
                  <Badge variant={state === 'Passed' ? 'success' : state === 'Running' ? 'cyan' : 'sapphire'} size="sm" className="mt-4">
                    {state}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[30px]">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[18px] border border-white/8 bg-accent-primary/10 text-accent-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Recommended action</p>
                <CardTitle className="mt-2 text-2xl">Regenerate decaying category pages</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-text-secondary">
            Comparison and best-of pages are decaying faster than product descriptions. Refreshing those surfaces first
            is likely to recover citation coverage with the least effort.
            <Button variant="primary" size="sm" className="mt-6 w-full">
              Launch refresh run
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
