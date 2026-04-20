'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Cpu, BarChart3 } from 'lucide-react'

export function Hero() {
  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-32">
      {/* Ambient backgrounds */}
      <div className="ambient-field" />
      
      {/* Center content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-sapphire-500/20 bg-sapphire-500/1 mt-10 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-label-xs font-semibold text-sapphire-300">
            Next-Gen AI Visibility Intelligence
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-display-2xl gradient-text-hero px-2"
        >
          Own the AI Answer Engine.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-body-lg text-neutral-400"
        >
          Generate high-fidelity, GEO-optimized content that guarantees citations in 
          ChatGPT, Claude, and Perplexity. Track your share of voice in the next era of search.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button 
            size="lg" 
            className="auros-glow h-14 rounded-full px-10 text-label-md font-bold text-white transition-all hover:scale-105"
          >
            Start Dominating AI
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="h-14 rounded-full border-neutral-800 bg-white/5 px-10 text-label-md font-semibold backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            Watch Demo
          </Button>
        </motion.div>

        {/* Bottom Social Proof / Tech Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-50 grayscale"
        >
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5" />
            <span className="text-label-sm font-medium tracking-widest text-neutral-400">GPT-4o CLAUDE 3.5</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            <span className="text-label-sm font-medium tracking-widest text-neutral-400">60% CITATION UPLIFT</span>
          </div>
        </motion.div>
      </div>

      {/* Hero Visual (Mockup Card Preview) */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-20 w-full max-w-6xl rounded-2xl border border-white/10 bg-[#0F1419]/50 p-2 shadow-2xl backdrop-blur-sm lg:mt-32"
      >
        <div className="rounded-xl border border-white/5 bg-neutral-900/40 p-4 lg:p-8">
           {/* Mockup Dashboard Preview Content */}
           <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="col-span-2 space-y-6">
                <div className="h-64 w-full rounded-lg bg-gradient-to-br from-sapphire-900/20 to-cyan-900/10 p-6">
                  <div className="h-full w-full rounded-md border border-dashed border-white/10 flex items-center justify-center">
                    <span className="text-label-xs text-neutral-600">AI VISIBILITY DATA VISUALIZATION</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="h-32 rounded-lg bg-white/5" />
                  <div className="h-32 rounded-lg bg-white/5" />
                </div>
              </div>
              <div className="space-y-6">
                <div className="h-full rounded-lg bg-white/5 p-6 space-y-4">
                  <div className="h-4 w-1/3 rounded bg-neutral-800" />
                  <div className="space-y-2">
                    <div className="h-3 w-full rounded bg-neutral-800/50" />
                    <div className="h-3 w-5/6 rounded bg-neutral-800/50" />
                    <div className="h-3 w-4/6 rounded bg-neutral-800/50" />
                  </div>
                  <div className="mt-8 pt-8 border-t border-white/5">
                    <div className="animate-pulse flex items-center gap-3">
                       <div className="h-8 w-8 rounded-full bg-cyan-500/20" />
                       <div className="h-4 w-1/2 rounded bg-cyan-500/10" />
                    </div>
                  </div>
                </div>
              </div>
           </div>
        </div>
        
        {/* Glow behind mockup */}
        <div className="absolute -inset-px -z-10 bg-gradient-to-r from-sapphire-500/20 to-cyan-500/20 blur-2xl opacity-50" />
      </motion.div>
    </div>
  )
}
