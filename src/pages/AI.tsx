// FILE: src/pages/AI.tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, MessageCircle } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

export default function AI() {
  const [chatbotOpen, setChatbotOpen] = useState(false)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">AI Recommendations</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Get personalized society and event suggestions.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <GlassCard hover={false} className="relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-neon-cyan/30"
                style={{
                  left: `${15 + i * 15}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                <Sparkles className="h-6 w-6" />
              </motion.span>
            ))}
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="rounded-3xl p-6 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/20">
              <Sparkles className="h-16 w-16 text-neon-cyan" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                Smart Society Recommendations
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Based on your interests and past activities, we recommend:
              </p>
              <ul className="space-y-2">
                {['Coding Club - High match (95%)', 'Photography Club - High match (88%)', 'Drama Society - Medium match (72%)'].map((rec, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <span className="h-2 w-2 rounded-full bg-neon-cyan" />
                    {rec}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Floating Chatbot Button */}
      <motion.button
        onClick={() => setChatbotOpen(!chatbotOpen)}
        className="fixed bottom-24 right-6 lg:bottom-8 lg:right-8 z-50
          flex h-14 w-14 items-center justify-center rounded-full
          bg-gradient-to-br from-neon-cyan to-neon-purple
          text-white shadow-glow-cyan
          hover:shadow-glow-cyan-lg
          focus:outline-none focus:ring-4 focus:ring-neon-cyan/50"
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        aria-label="Open AI Chat"
      >
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-neon-cyan"
          animate={{
            scale: [1, 1.4, 1.4],
            opacity: [0.5, 0, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
        <MessageCircle className="h-7 w-7 relative z-10" />
      </motion.button>

      {chatbotOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-36 right-6 lg:bottom-24 lg:right-8 z-50 w-80 max-w-[calc(100vw-3rem)]"
        >
          <GlassCard hover={false} className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-slate-800 dark:text-slate-100">AI Assistant</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              Hi! I can help you find societies and events. What are you interested in?
            </p>
            <input
              type="text"
              placeholder="Ask anything..."
              className="w-full rounded-3xl border border-white/20 bg-white/10 dark:bg-black/10 px-4 py-2 text-sm focus:border-neon-cyan outline-none"
            />
          </GlassCard>
        </motion.div>
      )}
    </div>
  )
}
