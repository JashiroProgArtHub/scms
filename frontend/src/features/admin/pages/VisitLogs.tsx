import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Users, Edit2, AlertTriangle, CheckCircle, Pill } from 'lucide-react'
import { MetricCard } from '@/components/common/MetricCard'
import { DataTable, Column } from '@/components/common/DataTable'
import { Button } from '@/components/common/Button'
import { Input, Select } from '@/components/common/FormField'
import { StatusBadge } from '@/components/common/StatusBadge'
import { mockVisits } from '@/utils/mockData'
import { Visit } from '@/types'

export const AdminVisitLogs: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [visits] = useState<Visit[]>(mockVisits)

  const filteredVisits = visits.filter(
    (visit) =>
      visit.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      visit.studentId.includes(searchQuery)
  )

  const metrics = [
    { label: 'TOTAL VISITS', value: '200', change: '↑ 12%', changeType: 'positive' as const, icon: <Users /> },
    { label: 'TO BE EDITED', value: '15', subtitle: 'Pending', icon: <Edit2 /> },
    { label: 'FREQUENT IMPRESSION', value: '6', subtitle: 'FEVER', icon: <AlertTriangle /> },
    { label: 'MOST USED MEDICATION', value: '6', subtitle: 'PARACETAMOL', icon: <Pill /> },
  ]

  const columns: Column<Visit>[] = [
    {
      key: 'id',
      label: 'Date',
      render: (_, row) => <span className="font-medium">{row.date}</span>,
    },
    {
      key: 'studentName',
      label: 'Name',
      render: (value) => <span className="font-semibold">{value}</span>,
    },
    {
      key: 'courseYrSec',
      label: 'Course Yr / Sec',
      render: (value) => (
        <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">{value}</span>
      ),
    },
    {
      key: 'impression',
      label: 'Impression',
      render: (value) => {
        const variant =
          value === 'Fever'
            ? 'fever'
            : value === 'Headache'
              ? 'headache'
              : value === 'Diarrhea'
                ? 'diarrhea'
                : 'default'
        return <StatusBadge variant={variant as any}>{value}</StatusBadge>
      },
    },
    {
      key: 'medication',
      label: 'Medication',
      render: (value) => <span>{value}</span>,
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Visit Logs</h1>
        <p className="text-gray-600">Manage and track clinical visits</p>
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
              change={metric.change}
              changeType={metric.changeType}
              icon={metric.icon}
              border={idx === 0 ? 'purple' : idx === 1 ? 'orange' : idx === 2 ? 'red' : 'green'}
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
            placeholder="Search by name..."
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
            { value: 'diarrhea', label: 'Diarrhea' },
          ]}
          placeholder="All Category"
        />
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Log New Visit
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
          data={filteredVisits}
          onEdit={(visit) => console.log('Edit:', visit)}
          onDelete={(visit) => console.log('Delete:', visit)}
          rowsPerPage={10}
        />
      </motion.div>
    </div>
  )
}
