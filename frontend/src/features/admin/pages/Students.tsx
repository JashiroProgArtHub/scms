import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Filter } from 'lucide-react'
import { DataTable, Column } from '@/components/common/DataTable'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/FormField'
import { mockStudents } from '@/utils/mockData'
import { Student } from '@/types'

export const AdminStudents: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [students] = useState<Student[]>(mockStudents)

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.includes(searchQuery)
  )

  const columns: Column<Student>[] = [
    {
      key: 'studentId',
      label: 'Student ID',
      render: (value) => <span className="font-semibold text-purple-700">{value}</span>,
    },
    {
      key: 'name',
      label: 'Student Name',
      render: (value) => <span className="font-medium">{value}</span>,
    },
    {
      key: 'yearSection',
      label: 'Year & Section',
      render: (value) => (
        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
          {value}
        </span>
      ),
    },
    {
      key: 'gender',
      label: 'Gender',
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Students Management</h1>
        <p className="text-gray-600">Showing 1-7 of 175 Students</p>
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
            placeholder="Filter by ID or Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="secondary">
          <Filter size={18} className="mr-2" />
          Year & Section
        </Button>
        <Button variant="secondary">
          <Filter size={18} className="mr-2" />
          Allergies (Any)
        </Button>
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Add New Record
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
          data={filteredStudents}
          onEdit={(student) => console.log('Edit:', student)}
          onDelete={(student) => console.log('Delete:', student)}
          rowsPerPage={10}
        />
      </motion.div>
    </div>
  )
}
