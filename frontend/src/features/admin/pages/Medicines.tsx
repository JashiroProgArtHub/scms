import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus } from 'lucide-react'
import { DataTable, Column } from '@/components/common/DataTable'
import { Button } from '@/components/common/Button'
import { Input, Select } from '@/components/common/FormField'
import { mockMedicines } from '@/utils/mockData'
import { Medicine } from '@/types'

export const AdminMedicines: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [medicines] = useState<Medicine[]>(mockMedicines)

  const filteredMedicines = medicines.filter(
    (med) =>
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns: Column<Medicine>[] = [
    {
      key: 'name',
      label: 'Medicine Name',
      render: (value) => <span className="font-semibold">{value}</span>,
    },
    {
      key: 'strength',
      label: 'Strength',
    },
    {
      key: 'stockUnit',
      label: 'Stock Unit',
      render: (value) => (
        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{value}</span>
      ),
    },
    {
      key: 'category',
      label: 'Category',
    },
    {
      key: 'expiryDate',
      label: 'Expiry Date',
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value) => <span className="font-medium">{value}</span>,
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Medicine Inventory</h1>
        <p className="text-gray-600">Manage medicine stock and information</p>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search medicines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          options={[
            { value: '', label: 'All Categories' },
            { value: 'analgesic', label: 'Analgesic' },
            { value: 'antibiotic', label: 'Antibiotic' },
            { value: 'respiratory', label: 'Respiratory' },
          ]}
          placeholder="All Categories"
        />
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Add Medicine
        </Button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <DataTable
          columns={columns}
          data={filteredMedicines}
          onEdit={(med) => console.log('Edit:', med)}
          onDelete={(med) => console.log('Delete:', med)}
          rowsPerPage={10}
        />
      </motion.div>
    </div>
  )
}
