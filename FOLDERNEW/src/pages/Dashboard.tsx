// FILE: FOLDERNEW/src/pages/Dashboard.tsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { Users, Calendar, TrendingUp, Sparkles } from 'lucide-react'
import StatCard from '@/components/StatCard'
import GlassCard from '@/components/GlassCard'

const lineData = [
  { name: 'Mon', members: 120 },
  { name: 'Tue', members: 145 },
  { name: 'Wed', members: 162 },
  { name: 'Thu', members: 178 },
  { name: 'Fri', members: 195 },
  { name: 'Sat', members: 210 },
  { name: 'Sun', members: 228 },
]

const pieData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 28, color: '#a855f7' },
  { name: 'Sports', value: 22, color: '#22c55e' },
  { name: 'Literary', value: 15, color: '#f59e0b' },
]

const recentActivity = [
  { id: 1, text: 'John joined Tech Society', time: '2 min ago' },
  { id: 2, text: 'Design Workshop registered', time: '15 min ago' },
  { id: 3, text: 'Cultural Fest tickets released', time: '1 hour ago' },
  { id: 4, text: 'New member in Sports Club', time: '2 hours ago' },
]

const upcomingEvents = [
  { id: 1, name: 'Tech Talk: AI in 2025', date: 'Feb 15', society: 'Tech' },
  { id: 2, name: 'Dance Workshop', date: 'Feb 16', society: 'Cultural' },
  { id: 3, name: 'Coding Competition', date: 'Feb 18', society: 'Tech' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Welcome back! Here's your society overview.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Members"
          value={1248}
          icon={Users}
          color="cyan"
        />
        <StatCard
          title="Active Societies"
          value={12}
          icon={Sparkles}
          color="purple"
        />
        <StatCard
          title="Events This Month"
          value={24}
          icon={Calendar}
          color="cyan"
        />
        <StatCard
          title="Growth Rate"
          value={18}
          icon={TrendingUp}
          suffix="%"
          color="purple"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
            Member Growth
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-slate-200 dark:stroke-slate-700"
                />
                <XAxis
                  dataKey="name"
                  className="text-slate-500 dark:text-slate-400"
                />
                <YAxis className="text-slate-500 dark:text-slate-400" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.9)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#00f5ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f5ff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
            Society Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl bg-white/20 dark:bg-black/20 p-4"
              >
                <p className="text-slate-700 dark:text-slate-300">
                  {item.text}
                </p>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
            Upcoming Events
          </h3>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between rounded-2xl bg-white/20 dark:bg-black/20 p-4 hover:bg-white/30 dark:hover:bg-black/30 transition-colors cursor-pointer"
              >
                <div>
                  <p className="font-medium text-slate-800 dark:text-white">
                    {event.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {event.society} • {event.date}
                  </p>
                </div>
                <Calendar className="h-5 w-5 text-neon-cyan" />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
