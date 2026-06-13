export type UserRole = 'admin' | 'nstp-head' | 'student-responder' | 'student'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

export interface Student {
  id: string
  name: string
  studentId: string
  yearSection: string
  gender: 'Male' | 'Female'
  dateOfBirth?: string
  address?: string
  bloodType?: string
  nationality?: string
  email?: string
  phoneNumber?: string
}

export interface Visit {
  id: string
  studentId: string
  studentName: string
  date: string
  impression: string
  medication: string
  courseYrSec: string
}

export interface Medicine {
  id: string
  name: string
  strength: string
  stockUnit: 'Tablet' | 'Syrup' | 'Capsule' | 'Vial'
  category: string
  expiryDate: string
  amount: number
}

export interface MedicineRequest {
  id: string
  studentId: string
  studentName: string
  reasonForRequest: string
  priorityLevel: 'Low' | 'Medium' | 'High'
  medicineDetails?: string
  status: 'Pending' | 'Approved' | 'Ready for Pickup' | 'Completed'
  dateRequested: string
}

export interface EmergencyCase {
  id: string
  patientName: string
  incidentType: 'Medication' | 'Accident' | 'Loss of Consciousness'
  dateTime: string
  location: string
  status: 'Active' | 'Pending' | 'Resolved'
}

export interface DashboardMetric {
  label: string
  value: number | string
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon?: React.ReactNode
}
