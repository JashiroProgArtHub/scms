import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, AlertTriangle, Heart, Stethoscope, Clock } from 'lucide-react'
import { MetricCard } from '@/components/common/MetricCard'
import { Button } from '@/components/common/Button'
import { StatusBadge } from '@/components/common/StatusBadge'
import { mockEmergencyCases } from '@/utils/mockData'

export const AdminEmergency: React.FC = () => {
  const metrics = [
    { label: 'AVAILABLE RESPONDERS', value: '15', icon: <Heart /> },
    { label: 'TOTAL ACTIVE INCIDENTS', value: '1', status: 'LIVE', icon: <AlertTriangle /> },
    { label: 'MOST CRITICAL TYPE', value: '15', status: 'LOSS OF CONSCIOUSNESS', icon: <Stethoscope /> },
    { label: 'TODAY', value: '15', icon: <Clock /> },
  ]

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Cases</h1>
        <p className="text-gray-600">Monitor and manage emergency incidents</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1, staggerChildren: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {metrics.map((metric, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <MetricCard
              label={metric.label}
              value={metric.value}
              icon={metric.icon}
              border={idx === 0 ? 'teal' : idx === 1 ? 'red' : idx === 2 ? 'purple' : 'gray'}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Incident Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-white rounded-lg shadow-sm p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Incident Feed</h2>
          <Button variant="primary">
            <Plus size={18} className="mr-2" />
            New Incident
          </Button>
        </div>

        <div className="space-y-4">
          {mockEmergencyCases.map((incident, idx) => (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`border-l-4 p-4 rounded-lg ${
                incident.status === 'Active'
                  ? 'border-red-500 bg-red-50'
                  : 'border-green-500 bg-green-50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-lg ${
                        incident.status === 'Active'
                          ? 'bg-red-500'
                          : 'bg-green-500'
                      }`}
                    >
                      {incident.status === 'Active' ? '⚠️' : '✓'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{incident.patientName}</h3>
                      <p className="text-sm text-gray-600">{incident.incidentType}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 ml-15">
                    <div>
                      <span className="font-medium">Date & Time: </span>
                      {incident.dateTime}
                    </div>
                    <div>
                      <span className="font-medium">Location: </span>
                      {incident.location}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <StatusBadge
                    variant={incident.status === 'Active' ? 'danger' : 'resolved'}
                  >
                    {incident.status}
                  </StatusBadge>
                  {incident.status === 'Active' && (
                    <Button variant="primary" size="sm">
                      Respond
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
