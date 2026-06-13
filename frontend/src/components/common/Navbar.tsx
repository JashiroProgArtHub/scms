import React from 'react'
import { Menu, Bell, LogOut, User } from 'lucide-react'
import { cn } from '@/utils/cn'

interface NavbarProps {
  title?: string
  onMenuClick?: () => void
  showMenuButton?: boolean
  userRole?: string
  userName?: string
}

export const Navbar = React.forwardRef<HTMLHeaderElement, NavbarProps>(
  ({ title, onMenuClick, showMenuButton = true, userRole = 'Admin', userName = 'Dr. Ghenai' }, ref) => (
    <header
      ref={ref}
      className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-40"
    >
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {showMenuButton && (
            <button
              onClick={onMenuClick}
              className="md:hidden text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
          )}
          {title && <h2 className="text-xl font-semibold text-gray-900 hidden md:block">{title}</h2>}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Search bar - desktop only */}
          <input
            type="text"
            placeholder="Search for medicines, logs, etc."
            className="hidden lg:block w-64 px-4 py-2 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
          />

          {/* Notification button */}
          <button className="relative text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Profile dropdown */}
          <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{userName}</p>
              <p className="text-xs text-gray-500">{userRole}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 text-white flex items-center justify-center font-semibold hover:shadow-lg transition-shadow">
              {userName.charAt(0)}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
)

Navbar.displayName = 'Navbar'
