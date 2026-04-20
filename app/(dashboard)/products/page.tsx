import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder'

export default function ProductsPage() {
  return (
    <DashboardPlaceholder
      eyebrow="Catalog intelligence"
      title="Products workspace"
      description="Import product catalogs, review SKU readiness, and prepare batch operations for generation and publishing."
      bullets={['CSV and Excel import', 'Store connectors', 'Bulk SKU actions']}
      cta="Import products"
    />
  )
}
