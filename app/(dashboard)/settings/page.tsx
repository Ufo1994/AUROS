import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder'

export default function SettingsPage() {
  return (
    <DashboardPlaceholder
      eyebrow="Platform settings"
      title="Configure integrations and prompts"
      description="Manage organization settings, model providers, prompt sources, and publishing credentials."
      bullets={['Prompt controls', 'Store integrations', 'Workspace preferences']}
      cta="Open settings"
    />
  )
}
