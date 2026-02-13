// FILE: src/components/Layout.tsx
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { useSidebar } from '@/context/SidebarContext'
import clsx from 'clsx'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { collapsed } = useSidebar()
  return (
    <div className="min-h-screen">
      <Sidebar />
      <div
        className={clsx(
          'transition-all duration-300',
          collapsed ? 'lg:pl-20' : 'lg:pl-64'
        )}
      >
        <Navbar />
        <main className="p-4 lg:p-8 pb-24 lg:pb-8 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}
