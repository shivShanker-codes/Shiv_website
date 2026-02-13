// FILE: src/pages/Dashboard.tsx
import { motion } from 'framer-motion'
import { Users, Calendar, TrendingUp, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { PieChart, Pie, Cell } from 'recharts'
import StatCard from '@/components/StatCard'
import GlassCard from '@/components/GlassCard'

const chartData = [
  { name: 'Mon', members: 120, events: 5 },
  { name: 'Tue', members: 135, events: 7 },
  { name: 'Wed', members: 150, events: 4 },
  { name: 'Thu', members: 142, events: 9 },
  { name: 'Fri', members: 168, events: 6 },
  { name: 'Sat', members: 180, events: 8 },
  { name: 'Sun', members: 195, events: 10 },
]

const pieData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 28, color: '#a855f7' },
  { name: 'Sports', value: 22, color: '#22c55e' },
  { name: 'Other', value: 15, color: '#f59e0b' },
]

const recentActivity = [
  { id: 1, action: 'New member joined Coding Club', time: '2 min ago' },
  { id: 2, action: 'Event "Hackathon 2025" created', time: '15 min ago' },
  { id: 3, action: 'Dance Society updated profile', time: '1 hr ago' },
  { id: 4, action: 'Sports Day registration opened', time: '2 hrs ago' },
]

const upcomingEvents = [
  { id: 1, name: 'Hackathon 2025', date: 'Feb 15', society: 'Coding Club' },
  { id: 2, name: 'Annual Fest', date: 'Feb 20', society: 'Cultural' },
  { id: 3, name: 'Cricket Tournament', date: 'Feb 22', society: 'Sports' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">Welcome back! Here&apos;s your overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <StatCard title="Total Societies" value={24} icon={<Users className="h-6 w-6" />} trend={{ value: 12, positive: true }} accent="cyan" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <StatCard title="Active Events" value={8} icon={<Calendar className="h-6 w-6" />} trend={{ value: 5, positive: true }} accent="purple" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <StatCard title="Total Members" value={1247} icon={<TrendingUp className="h-6 w-6" />} trend={{ value: 8, positive: true }} accent="cyan" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <StatCard title="Engagement" value={94} suffix="%" icon={<Activity className="h-6 w-6" />} trend={{ value: 3, positive: true }} accent="purple" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <GlassCard hover={false}>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Member Growth</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                  <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                  <YAxis className="text-xs" stroke="currentColor" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(12px)',
                    }}
                    labelStyle={{ color: 'inherit' }}
                  />
                  <Line type="monotone" dataKey="members" stroke="#00f5ff" strokeWidth={2} dot={{ fill: '#00f5ff' }} />
                  <Line type="monotone" dataKey="events" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <GlassCard hover={false}>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Society Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(12px)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <GlassCard hover={false}>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Recent Activity</h3>
            <ul className="space-y-3">
              {recentActivity.map((item, i) => (
                <li key={item.id} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                  <p className="text-sm text-slate-700 dark:text-slate-300">{item.action}</p>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <GlassCard hover={false}>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Upcoming Events</h3>
            <ul className="space-y-3">
              {upcomingEvents.map((item) => (
                <li key={item.id} className="flex items-center justify-between py-3 rounded-3xl px-4 bg-white/5 dark:bg-black/5 hover:bg-neon-cyan/5 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.society}</p>
                  </div>
                  <span className="text-sm font-medium text-neon-cyan">{item.date}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
