// FILE: FOLDERNEW/src/pages/AI.tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Send, MessageCircle } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

export default function AI() {
  const [chatOpen, setChatOpen] = useState(false)
  const [input, setInput] = useState('')

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          AI Recommendations
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Get personalized society and event suggestions powered by AI.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <GlassCard hover={false} className="relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-neon-cyan/20 blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-neon-purple/20 blur-3xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              }}
            />
          </div>
          <div className="relative flex items-start gap-6">
            <motion.div
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                repeatDelay: 2,
              }}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple"
            >
              <Sparkles className="h-8 w-8 text-white" />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Smart Recommendations
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Based on your interests in technology and design, we recommend
                joining <span className="font-semibold text-neon-cyan">Tech Society</span>{' '}
                and attending the{' '}
                <span className="font-semibold text-neon-purple">Design Workshop</span>{' '}
                on Feb 18. These align perfectly with your profile!
              </p>
              <motion.button
                type="button"
                className="mt-4 rounded-2xl bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3 font-semibold text-white shadow-glow-cyan hover:shadow-glow-cyan-lg transition-shadow"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Details
              </motion.button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-24 right-6 z-50 md:bottom-8"
      >
        <motion.button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple text-white shadow-glow-cyan"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-neon-cyan"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
          <MessageCircle className="h-8 w-8 relative z-10" />
        </motion.button>

        <AnimatePresence>
          {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-full right-0 mb-4 w-80 rounded-3xl backdrop-blur-xl border border-white/20 bg-white/90 dark:bg-slate-900/90 shadow-soft-dark overflow-hidden"
          >
            <div className="border-b border-white/20 bg-neon-cyan/10 p-4">
              <h4 className="font-semibold text-slate-800 dark:text-white">
                AI Assistant
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ask me about societies & events
              </p>
            </div>
            <div className="h-48 p-4 overflow-y-auto">
              <div className="rounded-2xl bg-white/50 dark:bg-black/30 p-3 text-sm text-slate-700 dark:text-slate-300">
                Hi! How can I help you find the perfect society or event?
              </div>
            </div>
            <div className="flex gap-2 p-4 border-t border-white/20">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-2xl border border-white/20 bg-white/50 dark:bg-black/30 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
              />
              <motion.button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-neon-cyan text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
