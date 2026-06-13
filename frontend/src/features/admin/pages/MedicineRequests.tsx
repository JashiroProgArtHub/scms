import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, FileText, Package, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { MetricCard } from '@/components/common/MetricCard'
import { DataTable, Column } from '@/components/common/DataTable'
import { Button } from '@/components/common/Button'
import { Input, Select } from '@/components/common/FormField'
import { StatusBadge } from '@/components/common/StatusBadge'
import { mockMedicineRequests } from '@/utils/mockData'
import { MedicineRequest } from '@/types'

export const AdminMedicineRequests: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [requests] = useState<MedicineRequest[]>(mockMedicineRequests)

  const filteredRequests = requests.filter(
    (req) =>
      req.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.id.includes(searchQuery)
  )

  const metrics = [
    { label: 'MY TOTAL REQUESTS', value: '1,248', change: '↑ 12%', changeType: 'positive' as const, icon: <FileText /> },
    { label: 'PENDING APPROVAL', value: '14', subtitle: 'Approval Progress: 35%', icon: <AlertCircle /> },
    { label: 'DISPENSATIONS READY', value: '08', subtitle: 'Action Required', icon: <Package /> },
  ]

  const columns: Column<MedicineRequest>[] = [
    {
      key: 'id',
      label: 'Request ID',
      render: (value) => <span className="font-semibold text-purple-700">{value}</span>,
    },
    {
      key: 'medicineDetails',
      label: 'Medicine Name',
      render: (value) => <span className="font-medium">{value}</span>,
    },
    {
      key: 'reasonForRequest',
      label: 'Quantity',
      render: () => <span>20 Tablets</span>,
    },
    {
      key: 'dateRequested',
      label: 'Date Requested',
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const variant =
          value === 'Pending'
            ? 'pending'
            : value === 'Approved'
              ? 'approved'
              : value === 'Ready for Pickup'
                ? 'ready'
                : 'completed'
        return <StatusBadge variant={variant as any}>{value}</StatusBadge>
      },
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Medicine Request</h1>
        <p className="text-gray-600">Manage medicine requests and dispensations</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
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
              change={metric.change}
              changeType={metric.changeType}
              icon={metric.icon}
              border={idx === 0 ? 'purple' : idx === 1 ? 'orange' : 'green'}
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
            placeholder="Search ID, medicine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          options={[
            { value: '', label: 'All Statuses' },
            { value: 'pending', label: 'Pending' },
            { value: 'approved', label: 'Approved' },
            { value: 'ready', label: 'Ready for Pickup' },
            { value: 'completed', label: 'Completed' },
          ]}
          placeholder="All Statuses"
        />
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          New Request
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
          data={filteredRequests}
          onEdit={(req) => console.log('Edit:', req)}
          onDelete={(req) => console.log('Delete:', req)}
          onView={(req) => console.log('View:', req)}
          rowsPerPage={10}
        />
      </motion.div>
    </div>
  )
}
