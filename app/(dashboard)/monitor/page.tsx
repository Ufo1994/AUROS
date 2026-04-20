import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder'

export default function MonitorPage() {
  return (
    <DashboardPlaceholder
      eyebrow="Visibility monitoring"
      title="Monitor citations across answer engines"
      description="Track citations, excerpts, and visibility snapshots across ChatGPT, Claude, Perplexity, and Gemini."
      bullets={['Snapshot history', 'Citation excerpts', 'Decay trend alerts']}
      cta="Run monitoring check"
    />
  )
}
