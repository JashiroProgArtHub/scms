import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AdminLayout } from '@/layouts/AdminLayout'
import { StudentLayout } from '@/layouts/StudentLayout'

// Admin Pages
import { AdminDashboard } from '@/features/admin/pages/Dashboard'
import { AdminStudents } from '@/features/admin/pages/Students'
import { AdminVisitLogs } from '@/features/admin/pages/VisitLogs'
import { AdminMedicineRequests } from '@/features/admin/pages/MedicineRequests'
import { AdminMedicines } from '@/features/admin/pages/Medicines'
import { AdminEmergency } from '@/features/admin/pages/Emergency'
import { AdminEmergencyReports } from '@/features/admin/pages/EmergencyReports'
import { AdminRegistration } from '@/features/admin/pages/Registration'

// Student Pages
import { StudentLogin } from '@/features/student/pages/Login'
import { StudentHome } from '@/features/student/pages/Home'
import { StudentRecords } from '@/features/student/pages/Records'
import { StudentProfile } from '@/features/student/pages/Profile'
import { StudentSettings } from '@/features/student/pages/Settings'

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route element={<AdminLayout role="Admin" userName="Dr. Ghenai" />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/visits" element={<AdminVisitLogs />} />
          <Route path="/admin/medicine-requests" element={<AdminMedicineRequests />} />
          <Route path="/admin/medicines" element={<AdminMedicines />} />
          <Route path="/admin/emergency" element={<AdminEmergency />} />
          <Route path="/admin/emergency-reports" element={<AdminEmergencyReports />} />
          <Route path="/admin/register" element={<AdminRegistration />} />
        </Route>

        {/* NSTP Head Routes */}
        <Route element={<AdminLayout role="NSTP Head" userName="Ms. Ghenai" />}>
          <Route path="/nstp-head/dashboard" element={<AdminDashboard />} />
          <Route path="/nstp-head/students" element={<AdminStudents />} />
          <Route path="/nstp-head/emergency" element={<AdminEmergency />} />
        </Route>

        {/* Student Responder Routes */}
        <Route element={<AdminLayout role="Student Responder" userName="Mr. Responder" />}>
          <Route path="/responder/dashboard" element={<AdminDashboard />} />
          <Route path="/responder/emergency" element={<AdminEmergency />} />
        </Route>

        {/* Student Routes */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route element={<StudentLayout />}>
          <Route path="/student" element={<StudentHome />} />
          <Route path="/student/records" element={<StudentRecords />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/settings" element={<StudentSettings />} />
        </Route>

        {/* Default Routes */}
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
      <p className="text-gray-600 mb-8">Page not found</p>
      <a
        href="/admin/dashboard"
        className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
      >
        Go to Dashboard
      </a>
    </div>
  </div>
)
