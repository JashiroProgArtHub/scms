import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/common/Navbar'
import { Sidebar } from '@/components/common/Sidebar'
import { useIsMobile } from '@/hooks/useIsMobile'
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  AlertCircle,
  BarChart3,
  Pill,
  ClipboardList,
} from 'lucide-react'

interface AdminLayoutProps {
  role?: string
  userName?: string
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  role = 'Admin',
  userName = 'Dr. Ghenai',
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isMobile = useIsMobile()

  const navItems = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Students', href: '/admin/students', icon: <Users size={20} /> },
    { label: 'Visits', href: '/admin/visits', icon: <FileText size={20} /> },
    { label: 'Medicine Requests', href: '/admin/medicine-requests', icon: <Pill size={20} /> },
    { label: 'Medicine Inventory', href: '/admin/medicines', icon: <Package size={20} /> },
    { label: 'Emergency', href: '/admin/emergency', icon: <AlertCircle size={20} /> },
    { label: 'Emergency Reports', href: '/admin/emergency-reports', icon: <BarChart3 size={20} /> },
    { label: 'Student Registration', href: '/admin/register', icon: <ClipboardList size={20} /> },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen || !isMobile}
        onClose={() => setSidebarOpen(false)}
        navItems={navItems}
        isAdmin={role === 'Admin'}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar
          title={role === 'Admin' ? 'Admin Portal' : role}
          onMenuClick={() => setSidebarOpen(true)}
          showMenuButton={isMobile}
          userRole={role}
          userName={userName}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
