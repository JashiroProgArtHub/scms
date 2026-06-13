import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Download, Filter } from 'lucide-react'
import { MetricCard } from '@/components/common/MetricCard'
import { DataTable, Column } from '@/components/common/DataTable'
import { Button } from '@/components/common/Button'
import { Input, Select } from '@/components/common/FormField'
import { StatusBadge } from '@/components/common/StatusBadge'

interface EmergencyLog {
  studentName: string
  condition: string
  medication: string
  building: string
  status: 'Pending' | 'Resolved' | 'Active'
  unit: string
  date: string
}

export const AdminEmergencyReports: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [logs] = useState<EmergencyLog[]>([
    {
      studentName: 'Argeyl Panganiban',
      condition: 'Headache',
      medication: 'Bioflu',
      building: '401',
      status: 'Pending',
      unit: 'Tablet',
      date: '12 Oct 2025',
    },
    {
      studentName: 'Argeyl Panganiban',
      condition: 'Unconsciousness',
      medication: 'Bioflu',
      building: '401',
      status: 'Resolved',
      unit: 'Tablet',
      date: '12 Oct 2025',
    },
    {
      studentName: 'Argeyl Panganiban',
      condition: 'Fever',
      medication: 'Bioflu',
      building: '401',
      status: 'Active',
      unit: 'Tablet',
      date: '12 Oct 2025',
    },
  ])

  const filteredLogs = logs.filter((log) =>
    log.studentName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const metrics = [
    { label: 'TOTAL RESOLVED', value: '167', icon: '✓', border: 'teal' as const },
    { label: 'AVAILABLE RESPONDERS', value: '7', icon: '👥', border: 'purple' as const },
    { label: 'TOTAL PENDING', value: '7', status: 'FLU / FEVER', icon: '⚠️', border: 'red' as const },
    { label: 'MOST USED MEDICATION', value: '7', status: 'PARACETAMOL', icon: '💊', border: 'gray' as const },
  ]

  const columns: Column<EmergencyLog>[] = [
    {
      key: 'studentName',
      label: 'Student Name',
      render: (value) => <span className="font-semibold">{value}</span>,
    },
    {
      key: 'condition',
      label: 'Condition',
    },
    {
      key: 'medication',
      label: 'Medication',
    },
    {
      key: 'building',
      label: 'Building',
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const variant =
          value === 'Pending' ? 'pending' : value === 'Resolved' ? 'resolved' : 'active'
        return <StatusBadge variant={variant as any}>{value}</StatusBadge>
      },
    },
    {
      key: 'unit',
      label: 'Unit',
    },
    {
      key: 'date',
      label: 'Date',
    },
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Report Logs</h1>
        <p className="text-gray-600">Monitor emergency incidents and responses</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {metrics.map((metric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <MetricCard
              label={metric.label}
              value={metric.value}
              icon={metric.icon}
              border={metric.border}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          options={[
            { value: '', label: 'All Category' },
            { value: 'fever', label: 'Fever' },
            { value: 'headache', label: 'Headache' },
          ]}
          placeholder="All Category"
        />
        <Button variant="secondary">
          <Download size={18} className="mr-2" />
          Export Logs
        </Button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <DataTable
          columns={columns}
          data={filteredLogs}
          onEdit={(log) => console.log('Edit:', log)}
          onDelete={(log) => console.log('Delete:', log)}
          rowsPerPage={10}
        />
      </motion.div>
    </div>
  )
}
