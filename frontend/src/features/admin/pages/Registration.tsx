import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FormField, Input, Select, TextArea } from '@/components/common/FormField'
import { Button } from '@/components/common/Button'

export const AdminRegistration: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    sex: 'Male',
    civilStatus: '',
    dateOfBirth: '',
    address: '',
    contactNo: '',
    nationality: '',
    placeOfBirth: '',
    course: '',
    email: '',
    religion: '',
    fbAccount: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Students Registration</h1>
        <p className="text-gray-600">Register a new student in the system</p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-sm p-8"
      >
        {/* Personal Information */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 border-l-4 border-purple-600 pl-4">
            Student Personal Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Full Name" required>
              <Input
                placeholder="Last Name, First Name, Middle Initial"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Age" required>
                <Input
                  type="number"
                  placeholder="Age"
                  value={formData.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                />
              </FormField>
              <FormField label="Sex" required>
                <Select
                  options={[
                    { value: 'Male', label: 'Male' },
                    { value: 'Female', label: 'Female' },
                  ]}
                  value={formData.sex}
                  onChange={(e) => handleChange('sex', e.target.value)}
                />
              </FormField>
            </div>

            <FormField label="Civil Status">
              <Input
                placeholder="Single / Married / etc."
                value={formData.civilStatus}
                onChange={(e) => handleChange('civilStatus', e.target.value)}
              />
            </FormField>

            <FormField label="Date of Birth" required>
              <Input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleChange('dateOfBirth', e.target.value)}
              />
            </FormField>

            <FormField label="Address" required>
              <Input
                placeholder="Street, Barangay, City/Municipality"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
              />
            </FormField>

            <FormField label="Contact No." required>
              <Input
                placeholder="+63 9XX XXX XXXX"
                value={formData.contactNo}
                onChange={(e) => handleChange('contactNo', e.target.value)}
              />
            </FormField>

            <FormField label="Nationality">
              <Input
                placeholder="Filipino"
                value={formData.nationality}
                onChange={(e) => handleChange('nationality', e.target.value)}
              />
            </FormField>

            <FormField label="Place of Birth">
              <Input
                placeholder="City/Municipality"
                value={formData.placeOfBirth}
                onChange={(e) => handleChange('placeOfBirth', e.target.value)}
              />
            </FormField>

            <FormField label="Course">
              <Input
                placeholder="Bachelor of Science in Information Technology"
                value={formData.course}
                onChange={(e) => handleChange('course', e.target.value)}
              />
            </FormField>

            <FormField label="E-Mail">
              <Input
                type="email"
                placeholder="student@email.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </FormField>

            <FormField label="Religion">
              <Input
                placeholder="Religion"
                value={formData.religion}
                onChange={(e) => handleChange('religion', e.target.value)}
              />
            </FormField>

            <FormField label="FB Account">
              <Input
                placeholder="facebook.com/username"
                value={formData.fbAccount}
                onChange={(e) => handleChange('fbAccount', e.target.value)}
              />
            </FormField>
          </div>
        </div>

        {/* Family Background */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 border-l-4 border-purple-600 pl-4">
            Family Background
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Do you have a child?">
              <div className="flex items-center gap-4">
                <Input type="text" placeholder="How many?" className="flex-1" />
                <input type="checkbox" className="w-5 h-5" />
              </div>
            </FormField>

            <FormField label="Is it inborn?">
              <div className="flex items-center gap-4">
                <Input type="text" placeholder="If no, when accident happen?" className="flex-1" />
                <input type="checkbox" className="w-5 h-5" />
              </div>
            </FormField>

            <FormField label="Are you a solo parent?">
              <div className="flex items-center gap-4">
                <Input type="text" placeholder="Since when?" className="flex-1" />
                <input type="checkbox" className="w-5 h-5" />
              </div>
            </FormField>

            <FormField label="Are you a PWD?">
              <div className="flex items-center gap-4">
                <Input type="text" placeholder="Which part of the body?" className="flex-1" />
                <input type="checkbox" className="w-5 h-5" />
              </div>
            </FormField>

            <FormField label="Part of Indigenous Peoples">
              <Input
                type="text"
                placeholder="What group or culture?"
              />
            </FormField>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-end">
          <Button variant="secondary">Cancel</Button>
          <Button variant="primary">Register Student</Button>
        </div>
      </motion.form>
    </div>
  )
}
