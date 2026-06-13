import React from 'react'
import { cn } from '@/utils/cn'

interface MetricCardProps {
  label: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon?: React.ReactNode
  className?: string
  border?: 'purple' | 'teal' | 'orange' | 'red' | 'gray'
}

const borderStyles: Record<string, string> = {
  purple: 'border-l-4 border-purple-600',
  teal: 'border-l-4 border-teal-500',
  orange: 'border-l-4 border-orange-500',
  red: 'border-l-4 border-red-500',
  gray: 'border-l-4 border-gray-300',
}

export const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  ({ label, value, change, changeType = 'neutral', icon, className, border = 'gray' }, ref) => (
    <div
      ref={ref}
      className={cn(
        'bg-white rounded-lg p-6 shadow-sm',
        borderStyles[border],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {change && (
              <span
                className={cn(
                  'text-sm font-medium',
                  changeType === 'positive' && 'text-green-600',
                  changeType === 'negative' && 'text-red-600',
                  changeType === 'neutral' && 'text-gray-600'
                )}
              >
                {change}
              </span>
            )}
          </div>
        </div>
        {icon && <div className="text-2xl opacity-70">{icon}</div>}
      </div>
    </div>
  )
)

MetricCard.displayName = 'MetricCard'
