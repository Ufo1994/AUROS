import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder'

export default function GeneratePage() {
  return (
    <DashboardPlaceholder
      eyebrow="Generation pipeline"
      title="Generate GEO assets"
      description="Configure output types, stream model progress, and review every content artifact before publishing."
      bullets={['Prompt configuration', 'Streaming progress', 'Quality gate review']}
      cta="Start generation run"
    />
  )
}
