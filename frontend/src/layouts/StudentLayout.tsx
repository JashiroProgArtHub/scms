import React from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, FileText, User, Settings, AlertCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

export const StudentLayout: React.FC = () => {
  const location = useLocation()

  const isActive = (href: string) => location.pathname === href

  const bottomNavItems = [
    { label: 'Home', href: '/student', icon: <Home size={24} /> },
    { label: 'Records', href: '/student/records', icon: <FileText size={24} /> },
    { label: 'Profile', href: '/student/profile', icon: <User size={24} /> },
    { label: 'Settings', href: '/student/settings', icon: <Settings size={24} /> },
  ]

  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Top header */}
      <header className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-purple-700">Medical Assist</h1>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <AlertCircle size={20} />
        </button>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex items-center justify-around">
        {bottomNavItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              'flex-1 flex flex-col items-center justify-center py-3 transition-colors duration-200',
              isActive(item.href)
                ? 'text-purple-700 border-t-2 border-purple-700'
                : 'text-gray-600 border-t-2 border-transparent'
            )}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
