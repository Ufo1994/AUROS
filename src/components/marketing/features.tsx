'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  HelpCircle, 
  Code2, 
  Lightbulb, 
  PenTool, 
  Share2, 
  Layers, 
  Star, 
  MessagesSquare, 
  ExternalLink 
} from 'lucide-react'

const features = [
  { icon: FileText, title: 'GEO Descriptions', desc: 'LLM-ready product descriptions optimized for retrieval keys.' },
  { icon: HelpCircle, title: 'Strategic FAQ', desc: 'Q&A segments designed to capture "How-to" snippets in AI responses.' },
  { icon: Code2, title: 'Schema.org JSON-LD', desc: 'Rich results markup that feeds structured data directly to crawlers.' },
  { icon: Lightbulb, title: 'AI Visibility Hints', desc: 'Invisible-to-eye but crawler-readable metadata hints for LLM bots.' },
  { icon: PenTool, title: 'Blog Engine', desc: 'Long-form editorial content optimized for deep semantic indexing.' },
  { icon: Share2, title: 'Social Distribution', desc: 'Automatic posts for Reddit and LinkedIn to build organic authority.' },
  { icon: Layers, title: 'Comparison Pages', desc: 'Competitive landscape data to secure "Best alternatives" results.' },
  { icon: Star, title: '"Best of" Pages', desc: 'Curated listicle content to dominate product recommendations.' },
  { icon: MessagesSquare, title: 'Q&A Pages', desc: 'Detailed landing pages answering specific user intent queries.' },
  { icon: ExternalLink, title: 'Multi-Channel Publish', desc: 'Direct export to WooCommerce, Shopify, or ZIP files.' },
]

export function Features() {
  return (
    <section className="relative py-24 lg:py-32" id="features">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <Badge variant="outline" className="mb-4 border-sapphire-500/20 bg-sapphire-500/10 text-sapphire-400">
            Feature Set
          </Badge>
          <h2 className="text-display-xl tracking-tight">10 Strategic Content Artefacts.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-md text-neutral-400">
            From schema markup to community discussions. We generate the entire semantic 
            ecosystem your brand needs to be cited by the world's most powerful LLMs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                glow 
                className="group relative h-full overflow-hidden border-white/5 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.04]"
              >
                <div className="flex h-full flex-col gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sapphire-500/10 text-sapphire-400 transition-colors group-hover:bg-sapphire-500/20 group-hover:text-cyan-400">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-label-md font-bold text-neutral-100">{feature.title}</h3>
                    <p className="text-body-sm text-neutral-500 line-clamp-2 md:line-clamp-none">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
