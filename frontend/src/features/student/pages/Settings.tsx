import React from 'react'
import { motion } from 'framer-motion'

export const StudentSettings: React.FC = () => {
  return (
    <div className="p-4 pb-32 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>

        <div className="space-y-4">
          {/* Notification Settings */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold text-gray-900 mb-4">Notifications</h2>
            <div className="space-y-3">
              <ToggleSetting label="Push Notifications" enabled={true} />
              <ToggleSetting label="Email Notifications" enabled={false} />
              <ToggleSetting label="SMS Alerts" enabled={true} />
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold text-gray-900 mb-4">Privacy</h2>
            <div className="space-y-3">
              <ToggleSetting label="Share Medical History" enabled={false} />
              <ToggleSetting label="Allow Emergency Contacts" enabled={true} />
            </div>
          </div>

          {/* App Settings */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold text-gray-900 mb-4">App</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">App Version</span>
                <span className="text-gray-500">v1.0.0</span>
              </div>
              <button className="w-full mt-4 px-4 py-2 rounded-lg bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors">
                Clear Cache
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

interface ToggleSettingProps {
  label: string
  enabled: boolean
}

const ToggleSetting: React.FC<ToggleSettingProps> = ({ label, enabled }) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-gray-700">{label}</span>
    <button
      className={`relative w-12 h-6 rounded-full transition-colors ${
        enabled ? 'bg-purple-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
)
