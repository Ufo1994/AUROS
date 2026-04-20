import Link from 'next/link'
import {
  ArrowRight,
  AudioWaveform,
  BadgeCheck,
  Bot,
  BrainCircuit,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Globe,
  Layers3,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const channels = ['ChatGPT', 'Claude', 'Perplexity', 'Gemini']
const outputs = [
  'Description',
  'FAQ',
  'Schema.org',
  'AI hint',
  'Blog',
  'Reddit',
  'LinkedIn',
  'Comparison',
  'Best-of',
  'Q&A',
]
const plans = [
  {
    name: 'Starter',
    price: '$0',
    blurb: 'Proof-of-concept for one catalog and one operator.',
    bullets: ['50 SKU', '1 publishing route', 'Core visibility snapshots'],
  },
  {
    name: 'Growth',
    price: '$199',
    blurb: 'For teams building repeatable GEO workflows every week.',
    bullets: ['2,000 SKU', 'All 10 content formats', 'Decay and share-of-voice dashboards'],
    featured: true,
  },
  {
    name: 'Agency',
    price: '$799',
    blurb: 'Multi-tenant operations for agencies and portfolio brands.',
    bullets: ['Unlimited organizations', 'Priority generation', 'Executive reporting'],
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-bg-base text-text-primary">
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_15%_10%,rgba(0,229,255,0.14),transparent_18%),radial-gradient(circle_at_80%_12%,rgba(124,58,237,0.18),transparent_24%),radial-gradient(circle_at_50%_120%,rgba(0,229,255,0.08),transparent_30%)]" />
      <div className="fixed inset-0 -z-10 signal-grid opacity-[0.18]" />

      <header className="sticky top-0 z-50 border-b border-white/6 bg-[rgba(7,9,12,0.78)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-white/10 bg-white/[0.03] text-accent-primary shadow-glow-cyan">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="signal-heading text-[1.35rem] leading-none">ÄUROS</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.34em] text-text-muted">AI Visibility System</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-text-secondary lg:flex">
            <a href="#positioning" className="hover:text-text-primary">
              Positioning
            </a>
            <a href="#system" className="hover:text-text-primary">
              System
            </a>
            <a href="#proof" className="hover:text-text-primary">
              Proof
            </a>
            <a href="#pricing" className="hover:text-text-primary">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden text-sm text-text-secondary md:block">
              Sign in
            </Link>
            <Button variant="primary" size="sm" asChild>
              <Link href="/overview">Open workspace</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1400px] gap-14 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-16">
        <div className="max-w-3xl">
          <Badge variant="cyan" className="mb-7">
            <Sparkles className="h-3.5 w-3.5" />
            Intelligence-grade GEO operations for ecommerce and agencies
          </Badge>

          <h1 className="signal-heading max-w-4xl text-[3.7rem] leading-[0.9] sm:text-[4.6rem] lg:text-[6.1rem]">
            Design your brand to be
            <span className="signal-gradient-text"> remembered, retrieved, and cited</span> by answer engines.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl">
            ÄUROS turns each product into a coordinated citation surface: ten content formats, multi-channel publishing,
            visibility measurement, and freshness monitoring built for the post-search web.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button variant="primary" size="xl" asChild>
              <Link href="/overview">
                Enter the command center
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="#proof">See the benchmark logic</a>
            </Button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              ['127', 'citations captured today'],
              ['31.4%', 'share of voice'],
              ['14d', 'freshness decay threshold'],
            ].map(([value, label]) => (
              <div key={label} className="signal-panel rounded-[24px] p-5">
                <p className="signal-kpi">{value}</p>
                <p className="mt-3 text-sm leading-6 text-text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-[12%] top-6 -z-10 h-40 rounded-full bg-accent-primary/15 blur-[80px]" />
          <div className="signal-panel relative overflow-hidden rounded-[34px] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/6 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Command center</p>
                <p className="mt-2 text-lg">Citation signal for Salomon XT-6</p>
              </div>
              <Badge variant="cyan" pulse>
                Live trace
              </Badge>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <div className="rounded-[26px] border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Citation rate</p>
                      <p className="signal-kpi mt-4">84.3%</p>
                    </div>
                    <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs text-amber-200">
                      Decay risk in 2 days
                    </div>
                  </div>

                  <div className="mt-8 grid h-44 grid-cols-7 items-end gap-3">
                    {[34, 49, 46, 58, 71, 64, 82].map((height, index) => (
                      <div key={`${height}-${index}`} className="flex h-full items-end">
                        <div
                          className={`w-full rounded-t-full ${
                            index >= 5
                              ? 'bg-[linear-gradient(180deg,rgba(0,229,255,1),rgba(0,229,255,0.32))]'
                              : 'bg-[linear-gradient(180deg,rgba(255,255,255,0.34),rgba(255,255,255,0.08))]'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-4">
                  {channels.map((channel, index) => (
                    <div key={channel} className="rounded-[22px] border border-white/6 bg-white/[0.03] p-4">
                      <p className="text-xs text-text-muted">{channel}</p>
                      <p className={`mt-4 font-mono text-2xl ${index === 2 ? 'text-accent-primary' : 'text-text-primary'}`}>
                        {['89%', '74%', '92%', '68%'][index]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[26px] border border-white/6 bg-white/[0.03] p-5">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Share of voice</p>
                  <div className="mx-auto mt-6 flex h-48 w-48 items-center justify-center rounded-full bg-[conic-gradient(var(--accent-primary)_0deg_125deg,rgba(124,58,237,0.95)_125deg_220deg,rgba(255,255,255,0.08)_220deg_360deg)] p-6">
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-bg-base">
                      <p className="font-mono text-4xl text-accent-primary">31.7%</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.26em] text-text-muted">your brand</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[26px] border border-white/6 bg-white/[0.03] p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Radar className="h-4 w-4 text-accent-primary" />
                    <p className="text-[11px] uppercase tracking-[0.32em] text-text-muted">Generation flow</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      ['Description', 'Passed'],
                      ['FAQ', 'Passed'],
                      ['Comparison page', 'Running'],
                      ['Best-of page', 'Queued'],
                    ].map(([item, state]) => (
                      <div key={item} className="flex items-center justify-between rounded-[18px] border border-white/6 bg-bg-elevated/80 px-4 py-3">
                        <span className="text-sm text-text-primary">{item}</span>
                        <Badge variant={state === 'Passed' ? 'success' : state === 'Running' ? 'cyan' : 'sapphire'} size="sm">
                          {state}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="positioning" className="mx-auto max-w-[1400px] px-6 py-10">
        <div className="grid gap-4 rounded-[34px] border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-6 lg:grid-cols-[1.1fr_0.9fr_0.8fr] lg:p-8">
          <div className="pr-4">
            <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Positioning</p>
            <h2 className="signal-heading mt-4 text-4xl leading-tight">Not a content generator. A retrieval architecture for brands.</h2>
          </div>
          <div className="text-sm leading-7 text-text-secondary">
            Standard SEO tooling optimizes pages. ÄUROS optimizes the evidence system around each SKU so answer engines
            can recognize, compare, quote, and surface the right product faster.
          </div>
          <div className="text-sm leading-7 text-text-secondary">
            The result is a product that feels closer to Linear, Stripe, and premium operator tools than to generic AI
            wrappers.
          </div>
        </div>
      </section>

      <section id="system" className="mx-auto max-w-[1400px] px-6 py-20">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">System</p>
            <h2 className="signal-heading mt-4 text-5xl">One SKU becomes a coordinated answer surface.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-text-secondary">
            Inspired by dense operator products and research-backed dashboard patterns, the system privileges scanability,
            trust, and decision speed over decorative noise.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-4">
            {[
              ['Generative coverage', 'Ten distinct content assets mapped to different retrieval and citation contexts.', BrainCircuit],
              ['Publication control', 'WooCommerce, Shopify, PrestaShop, and file export from one review workflow.', Workflow],
              ['Visibility intelligence', 'Citation rate, share of voice, and decay alerts in one operator view.', AudioWaveform],
            ].map(([title, copy, Icon]) => (
              <div key={title} className="signal-panel signal-card-hover rounded-[28px] p-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/8 bg-accent-primary/10 text-accent-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">{copy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="signal-panel rounded-[30px] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Output matrix</p>
                <h3 className="mt-3 text-2xl">Coverage across intent layers</h3>
              </div>
              <Badge variant="sapphire">10 outputs</Badge>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {outputs.map((item, index) => (
                <div key={item} className="rounded-[22px] border border-white/6 bg-white/[0.03] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs text-text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <Check className="h-4 w-4 text-accent-primary" />
                  </div>
                  <p className="text-base text-text-primary">{item}</p>
                  <p className="mt-2 text-xs leading-6 text-text-secondary">
                    Tuned for visibility, consistency, and publication readiness.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="mx-auto max-w-[1400px] px-6 py-20">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Proof layer</p>
            <h2 className="signal-heading mt-4 text-5xl">Built to look credible before a word is read.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-text-secondary">
            The visual language leans on trust-heavy cool hues, disciplined contrast, clear hierarchy, and dense but
            calm data presentation rather than spectacle-first AI clichés.
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="signal-panel rounded-[30px] overflow-hidden">
            <div className="grid border-b border-white/6 px-6 py-4 text-[11px] uppercase tracking-[0.32em] text-text-muted md:grid-cols-[1.2fr_repeat(4,0.7fr)]">
              <span>Signal benchmark</span>
              <span>ÄUROS</span>
              <span>SEO suite</span>
              <span>AI writer</span>
              <span>CMS plugin</span>
            </div>
            {[
              ['Citation monitoring', true, false, false, false],
              ['Content decay model', true, false, false, false],
              ['10-format content system', true, false, true, false],
              ['Multi-tenant operations', true, true, false, false],
              ['Publishing layer', true, false, false, true],
            ].map(([label, a, b, c, d]) => (
              <div key={label} className="grid items-center border-b border-white/6 px-6 py-4 text-sm md:grid-cols-[1.2fr_repeat(4,0.7fr)]">
                <span className="text-text-primary">{label}</span>
                {[a, b, c, d].map((value, index) => (
                  <span key={`${label}-${index}`} className={value ? 'text-accent-primary' : 'text-text-muted'}>
                    {value ? 'Yes' : 'No'}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="grid gap-4">
            {[
              ['Trust', 'Cool-spectrum primaries and restrained glow effects bias the product toward competence and stability rather than novelty theater.', Globe],
              ['Clarity', 'Clear panels, fewer decorative interruptions, and deliberate spacing echo current best operator tools.', BadgeCheck],
              ['Density', 'Table- and dashboard-like structures make the product feel serious enough for agencies and ecommerce teams.', ChartNoAxesCombined],
            ].map(([title, copy, Icon]) => (
              <div key={title} className="signal-panel rounded-[28px] p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/8 bg-white/[0.03] text-accent-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-20">
        <div className="signal-panel rounded-[34px] p-6 lg:p-8">
          <div className="mb-8 flex items-center gap-3">
            <div className="signal-dot" />
            <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Workflow</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-5">
            {[
              ['Import', 'CSV, Excel, WooCommerce, Shopify', Globe],
              ['Configure', 'Channels, quality gates, and prompt behavior', Layers3],
              ['Generate', 'Streamed content progress across 10 output types', BrainCircuit],
              ['Review', 'Preview, QA, and approval in one place', BadgeCheck],
              ['Publish', 'Storefronts, files, and authority distribution', Bot],
            ].map(([title, copy, Icon], index) => (
              <div key={title} className="relative rounded-[24px] border border-white/6 bg-white/[0.02] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-accent-secondary/14 text-accent-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-sm text-text-muted">0{index + 1}</span>
                </div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{copy}</p>
                {index < 4 ? <ChevronRight className="absolute -right-3 top-1/2 hidden h-6 w-6 text-accent-primary/50 lg:block" /> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-[1400px] px-6 py-20">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.34em] text-text-muted">Pricing</p>
          <h2 className="signal-heading mt-4 text-5xl">Structured for pilots, growth teams, and agencies.</h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[30px] p-6 ${plan.featured ? 'border border-accent-primary/25 bg-[linear-gradient(180deg,rgba(0,229,255,0.11),rgba(255,255,255,0.03))]' : 'signal-panel'}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-2xl">{plan.name}</p>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">{plan.blurb}</p>
                </div>
                {plan.featured ? <Badge variant="cyan">Recommended</Badge> : null}
              </div>
              <div className="mt-8 flex items-end gap-2">
                <span className="signal-heading text-5xl">{plan.price}</span>
                <span className="pb-1 text-sm text-text-secondary">/ month</span>
              </div>
              <div className="my-6 h-px bg-white/8" />
              <div className="space-y-3">
                {plan.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-center gap-3 text-sm text-text-secondary">
                    <div className="signal-dot" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/6 px-6 py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="signal-heading text-3xl">ÄUROS</p>
            <p className="mt-2 text-sm text-text-secondary">Signal Intelligence for the answer-engine era.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/overview">View dashboard</Link>
            </Button>
            <Button variant="primary" size="sm">
              Request a demo
            </Button>
          </div>
        </div>
      </footer>
    </main>
  )
}
