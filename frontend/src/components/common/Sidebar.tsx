import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/utils/cn'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  navItems: NavItem[]
  isAdmin?: boolean
}

export const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  ({ isOpen, onClose, navItems, isAdmin = true }, ref) => {
    const location = useLocation()

    const isActive = (href: string) => location.pathname === href

    return (
      <>
        {/* Mobile overlay */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}

        {/* Sidebar */}
        <motion.aside
          ref={ref}
          initial={{ x: -256 }}
          animate={{ x: isOpen ? 0 : -256 }}
          exit={{ x: -256 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-purple-700 to-purple-900 text-white z-50 flex flex-col',
            'md:static md:translate-x-0 md:z-0'
          )}
        >
          {/* Header */}
          <div className="p-6 flex items-center justify-between md:justify-start">
            <h1 className="text-2xl font-bold">MediFlow</h1>
            <button
              onClick={onClose}
              className="md:hidden text-white hover:bg-purple-600 p-2 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200',
                  isActive(item.href)
                    ? 'bg-white/20 text-white'
                    : 'text-purple-100 hover:text-white hover:bg-white/10'
                )}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/20">
            <p className="text-xs text-purple-200 text-center">
              {isAdmin ? 'Admin Portal' : 'Clinical Management'}
            </p>
          </div>
        </motion.aside>
      </>
    )
  }
)

Sidebar.displayName = 'Sidebar'
