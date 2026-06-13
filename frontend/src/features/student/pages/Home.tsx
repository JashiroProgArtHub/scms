import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Eye, AlertTriangle, TrendingUp } from 'lucide-react'
import { MetricCard } from '@/components/common/MetricCard'
import { Button } from '@/components/common/Button'
import { mockStudentUser, mockVisits } from '@/utils/mockData'

export const StudentHome: React.FC = () => {
  const recentVisits = mockVisits.filter((v) => v.studentId === mockStudentUser.id).slice(0, 3)

  return (
    <div className="p-4 pb-32 max-w-2xl mx-auto">
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-2 gap-3 mb-6"
      >
        <MetricCard
          label="Total Visits"
          value="48"
          change="↑ 12%"
          changeType="positive"
          icon={<Eye className="text-green-600" />}
          border="green"
        />
        <MetricCard
          label="Emergency"
          value="3"
          change="-2"
          changeType="negative"
          icon={<AlertTriangle className="text-red-600" />}
          border="red"
        />
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mb-6"
      >
        <input
          type="text"
          placeholder="Search medical logs, drugs, or dates..."
          className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
        />
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="flex gap-4 border-b border-gray-200 mb-6"
      >
        <button className="px-4 py-2 font-medium text-purple-700 border-b-2 border-purple-700">
          Visit logs
        </button>
        <button className="px-4 py-2 font-medium text-gray-600 border-b-2 border-transparent">
          Emergency logs
        </button>
      </motion.div>

      {/* Recent Visits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-3"
      >
        {recentVisits.map((visit, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg bg-blue-50 border border-blue-100"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🛡️</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 capitalize">{visit.impression}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-medium text-purple-600">💊 {visit.medication}</span>
                </p>
                <p className="text-xs text-gray-500 mt-2">{visit.date}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Quick Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="mt-8 pt-4 border-t border-gray-200"
      >
        <Button variant="primary" className="w-full">
          <Plus size={20} className="mr-2" />
          Log New Medical Issue
        </Button>
      </motion.div>
    </div>
  )
}
