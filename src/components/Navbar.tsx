// FILE: src/components/Navbar.tsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, User, LogOut } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import clsx from 'clsx'

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications] = useState(3)

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl border-b border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10">
      <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-8">
        <Link
          to="/"
          className="lg:hidden text-xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent"
        >
          SocietyHub
        </Link>

        <div className="flex-1 max-w-xl hidden sm:block">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Search societies, events..."
              className="w-full rounded-3xl border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10
                py-2.5 pl-12 pr-4 text-sm placeholder-slate-400 focus:border-neon-cyan/50 focus:outline-none
                focus:ring-2 focus:ring-neon-cyan/20 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="sm:hidden flex h-10 w-10 items-center justify-center rounded-3xl
              bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
              hover:border-neon-cyan/50 transition-all"
          >
            <Search className="h-5 w-5 text-slate-400" />
          </button>

          <button className="relative flex h-10 w-10 items-center justify-center rounded-3xl
            bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
            hover:border-neon-cyan/50 transition-all group">
            <Bell className="h-5 w-5 text-slate-400 group-hover:text-neon-cyan" />
            {notifications > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full
                  bg-rose-500 text-[10px] font-bold text-white animate-pulse-slow"
              >
                {notifications}
              </motion.span>
            )}
          </button>

          <ThemeToggle />

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-3xl pl-2 pr-4 py-2
                bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
                hover:border-neon-cyan/50 transition-all"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-300">
                Admin
              </span>
              <ChevronDown className={clsx('h-4 w-4 text-slate-400 transition-transform', profileOpen && 'rotate-180')} />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileOpen(false)}
                    aria-hidden
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 rounded-3xl py-2
                      backdrop-blur-xl border border-white/20 dark:border-white/10
                      bg-white/10 dark:bg-black/10 shadow-soft dark:shadow-soft-dark z-50"
                  >
                    <div className="px-4 py-2 border-b border-white/10">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Admin User</p>
                      <p className="text-xs text-slate-500">admin@college.edu</p>
                    </div>
                    <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-white/10 dark:hover:bg-black/10">
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="sm:hidden overflow-hidden border-t border-white/10"
          >
            <div className="p-4">
              <input
                type="search"
                placeholder="Search..."
                className="w-full rounded-3xl border border-white/20 bg-white/10 py-3 px-4 text-sm"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
