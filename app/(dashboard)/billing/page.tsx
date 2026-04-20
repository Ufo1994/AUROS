import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder'

export default function BillingPage() {
  return (
    <DashboardPlaceholder
      eyebrow="Billing"
      title="Manage plans and usage"
      description="Review subscription status, token allocation, and workspace-level usage controls."
      bullets={['Plan overview', 'Usage limits', 'Invoices and portal']}
      cta="Open billing portal"
    />
  )
}
