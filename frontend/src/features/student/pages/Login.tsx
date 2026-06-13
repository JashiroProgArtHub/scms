import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/FormField'

export const StudentLogin: React.FC = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login - in real app would authenticate
    navigate('/student')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
            ⚕️
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Assist</h1>
          <p className="text-gray-600 mt-2">Healthcare professional login portal</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Email / User ID</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">✉️</span>
              <Input
                type="email"
                placeholder="Enter your credentials"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="pl-10"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.remember}
                onChange={(e) => setFormData((prev) => ({ ...prev, remember: e.target.checked }))}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-600">Remember this device</span>
            </label>
            <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-700">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <Button variant="primary" className="w-full" size="lg">
            Login
            <span className="ml-2">→</span>
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-500 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Additional Info */}
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span className="text-green-600">🔒</span>
            <span>Secure Portal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600">🛡️</span>
            <span>Support</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/student/register')}
              className="font-medium text-purple-600 hover:text-purple-700"
            >
              Create an Account
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
