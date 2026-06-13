import React from 'react'
import { motion } from 'framer-motion'
import { Edit2, LogOut } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { mockStudentUser, mockStudents } from '@/utils/mockData'

export const StudentProfile: React.FC = () => {
  const student = mockStudents.find((s) => s.id === mockStudentUser.id)!

  return (
    <div className="p-4 pb-32 max-w-2xl mx-auto">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-8"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 text-white flex items-center justify-center font-bold text-4xl mx-auto mb-4">
          {mockStudentUser.name.charAt(0)}
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{mockStudentUser.name}</h1>
        <p className="text-gray-600">Patient ID: {student.studentId}</p>
      </motion.div>

      {/* Personal Information */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="bg-white rounded-lg p-4 mb-4 shadow-sm"
      >
        <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-4">
          👤 Personal Information
        </h2>
        <div className="space-y-4">
          <InfoRow label="Date of Birth" value={student.dateOfBirth} />
          <InfoRow label="Gender" value={student.gender} />
          <InfoRow label="Blood Type" value={student.bloodType} />
          <InfoRow label="Nationality" value={student.nationality} />
        </div>
      </motion.div>

      {/* Contact & Guardian */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-white rounded-lg p-4 mb-4 shadow-sm"
      >
        <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-4">
          📞 Contact & Guardian
        </h2>
        <div className="space-y-4">
          <InfoRow label="Phone Number" value={student.phoneNumber} />
          <InfoRow label="Email Address" value={student.email} />
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm font-semibold text-gray-700 mb-3">Emergency Contact</p>
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="font-semibold text-gray-900">Maria Loberanes</p>
              <p className="text-sm text-gray-600">Guardian / Mother</p>
              <p className="text-sm text-gray-600 mt-2">+63 998 765 4321</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Medical Information */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="bg-white rounded-lg p-4 mb-8 shadow-sm"
      >
        <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-4">
          ⚕️ Medical Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3">
            <span className="text-gray-600">Last Visit</span>
            <span className="font-semibold text-gray-900">Jan 12, 2024</span>
          </div>
          <div className="flex items-center justify-between py-3 border-t border-gray-200">
            <span className="text-gray-600">Allergies</span>
            <span className="font-semibold text-red-600">Penicillin</span>
          </div>
          <div className="flex items-center justify-between py-3 border-t border-gray-200">
            <span className="text-gray-600">Nurse</span>
            <span className="font-semibold text-gray-900">Dr. Nurse</span>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="space-y-3"
      >
        <Button variant="outline" className="w-full">
          <Edit2 size={18} className="mr-2" />
          Edit Profile
        </Button>
        <Button variant="secondary" className="w-full">
          <LogOut size={18} className="mr-2" />
          Sign Out Account
        </Button>
      </motion.div>
    </div>
  )
}

interface InfoRowProps {
  label: string
  value?: string
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
    <span className="text-gray-600">{label}</span>
    <span className="font-semibold text-gray-900">{value || 'N/A'}</span>
  </div>
)
