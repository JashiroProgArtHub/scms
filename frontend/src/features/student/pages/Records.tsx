import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { Input } from '@/components/common/FormField'
import { StatusBadge } from '@/components/common/StatusBadge'
import { mockStudentUser, mockVisits } from '@/utils/mockData'

export const StudentRecords: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'visits' | 'emergencies'>('visits')

  const studentVisits = mockVisits.filter((v) => v.studentId === mockStudentUser.id)
  const filteredVisits = studentVisits.filter((visit) =>
    visit.impression.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const emergencyLogs = [
    {
      id: '1',
      title: 'Unconsciousness',
      location: 'Building 401',
      date: 'May 21, 2025',
      medication: 'Amoxicillin',
      status: 'Pending',
    },
    {
      id: '2',
      title: 'Injury',
      location: 'Computer Lab 3',
      date: 'Oct 12, 2023',
      medication: 'Amoxicillin',
      status: 'Resolved',
    },
    {
      id: '3',
      title: 'Unconsciousness',
      location: 'Building 301',
      date: 'Sep 28, 2023',
      medication: 'Amoxicillin',
      status: 'Resolved',
    },
  ]

  return (
    <div className="p-4 pb-32 max-w-2xl mx-auto">
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Visits</p>
              <p className="text-2xl font-bold text-gray-900">48</p>
            </div>
            <span className="text-2xl">👁️</span>
          </div>
          <p className="text-xs text-green-600 mt-2">↑ 12%</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Emergency</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <span className="text-2xl">⚠️</span>
          </div>
          <p className="text-xs text-red-600 mt-2">-2</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mb-4"
      >
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search medical logs, drugs, or dates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="flex gap-4 border-b border-gray-200 mb-6"
      >
        <button
          onClick={() => setActiveTab('visits')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'visits'
              ? 'text-purple-700 border-purple-700'
              : 'text-gray-600 border-transparent'
          }`}
        >
          Visit logs
        </button>
        <button
          onClick={() => setActiveTab('emergencies')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'emergencies'
              ? 'text-purple-700 border-purple-700'
              : 'text-gray-600 border-transparent'
          }`}
        >
          Emergency logs
        </button>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-3"
      >
        {activeTab === 'visits' ? (
          filteredVisits.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No visit logs found</p>
          ) : (
            filteredVisits.map((visit, idx) => (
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
            ))
          )
        ) : (
          emergencyLogs.map((log, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border ${
                log.status === 'Pending'
                  ? 'bg-yellow-50 border-yellow-100'
                  : 'bg-green-50 border-green-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    log.status === 'Pending'
                      ? 'bg-yellow-100'
                      : 'bg-green-100'
                  }`}
                >
                  <span className="text-lg">{log.status === 'Pending' ? '⚠️' : '✓'}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{log.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{log.location}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    💊 {log.medication}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-500">{log.date}</p>
                    <StatusBadge
                      variant={log.status === 'Pending' ? 'pending' : 'resolved'}
                    >
                      {log.status}
                    </StatusBadge>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </motion.div>
    </div>
  )
}
