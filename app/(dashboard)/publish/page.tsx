import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder'

export default function PublishPage() {
  return (
    <DashboardPlaceholder
      eyebrow="Publication layer"
      title="Publish and export"
      description="Route approved content to WooCommerce, Shopify, PrestaShop, or downloadable file bundles."
      bullets={['Channel selection', 'Per-SKU status', 'Export logs']}
      cta="Open publish flow"
    />
  )
}
