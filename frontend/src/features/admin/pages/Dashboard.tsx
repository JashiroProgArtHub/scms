import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Users, AlertCircle, Pill, FileText, TrendingUp } from 'lucide-react'
import { MetricCard } from '@/components/common/MetricCard'
import { Button } from '@/components/common/Button'

export const AdminDashboard: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 text-white shadow-lg">
          <h1 className="text-4xl font-bold mb-2">Welcome, Dr. Ghenai</h1>
          <p className="text-purple-100">Have a nice day at work! You have 3 pending emergency reports to review.</p>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <motion.div variants={itemVariants}>
          <MetricCard
            label="BSHM"
            value="3,148"
            change="↑ 12%"
            changeType="positive"
            icon={<Users className="text-purple-600" />}
            border="purple"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <MetricCard
            label="BEED"
            value="700"
            icon={<Users className="text-teal-500" />}
            border="teal"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <MetricCard
            label="BSIT"
            value="500"
            icon={<Users className="text-gray-600" />}
            border="gray"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <MetricCard
            label="BSED"
            value="15"
            icon={<Users className="text-orange-500" />}
            border="orange"
          />
        </motion.div>
      </motion.div>

      {/* Quick Actions & Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>
              <span className="text-gray-400">⚡</span>
            </div>
            <div className="space-y-3">
              <Button className="w-full" variant="primary">
                <span className="mr-2">+</span>
                Request Medicine
              </Button>
              <Button className="w-full" variant="secondary">
                <span className="mr-2">📋</span>
                Log Visit
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Emergency & Reports */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Emergency Cases */}
          <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Emergency Reported Cases</h3>
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-green-600 text-lg">✓</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">All Clear</p>
                    <p className="text-sm text-gray-600">No active emergency protocols</p>
                  </div>
                </div>
              </div>
            </div>
            <Button className="w-full mt-4" variant="secondary">
              <span className="mr-2">👁️</span>
              View Emergency Reports
            </Button>
          </div>

          {/* Recent Visits */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Visits</h3>
            <div className="space-y-3">
              {[
                {
                  name: 'Jashen Loberanes',
                  complaint: 'Headache',
                  date: 'March 29, 2026',
                },
                {
                  name: 'Jashen Loberanes',
                  complaint: 'Headache',
                  date: 'March 29, 2026',
                },
                {
                  name: 'Jashen Loberanes',
                  complaint: 'Headache',
                  date: 'March 29, 2026',
                },
              ].map((visit, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border-b border-gray-200">
                  <div>
                    <p className="font-semibold text-gray-900">{visit.name}</p>
                    <p className="text-sm text-gray-600">{visit.complaint}</p>
                  </div>
                  <p className="text-sm text-gray-500">{visit.date}</p>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="outline">
              VIEW ALL
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Responders Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 bg-white rounded-lg p-6 shadow-sm"
      >
        <h3 className="text-lg font-bold text-gray-900 mb-4">Responders</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { name: 'Jashen Loberanes', status: 'online' },
            { name: 'Ryan Christian Daro', status: 'online' },
            { name: 'Ghenaissa Mundia', status: 'online' },
            { name: 'Kevin Karl', status: 'offline' },
          ].map((responder, idx) => (
            <div key={idx} className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold mb-2">
                {responder.name.charAt(0)}
              </div>
              <p className="text-sm font-medium text-gray-900">{responder.name.split(' ')[0]}</p>
              <p
                className={`text-xs ${responder.status === 'online' ? 'text-green-600' : 'text-gray-500'}`}
              >
                {responder.status === 'online' ? '🟢 Online' : 'Offline'}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
