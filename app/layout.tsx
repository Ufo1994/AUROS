import type { Metadata } from 'next'
import { DM_Serif_Display, Geist, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'

const displayFont = DM_Serif_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: '400',
  display: 'swap',
})

const bodyFont = Geist({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ÄUROS',
    template: '%s | ÄUROS',
  },
  description:
    'AI visibility platform for ecommerce teams and agencies. Generate GEO content, publish it across channels, and monitor citations across leading LLMs.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    title: 'ÄUROS',
    description: 'Signal Intelligence for AI visibility, citation rate, and share of voice.',
    siteName: 'ÄUROS',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
