import React from 'react'
import { cn } from '@/utils/cn'

type BadgeVariant = 
  | 'default' | 'pending' | 'approved' | 'ready' | 'resolved' | 'active' 
  | 'completed' | 'fever' | 'headache' | 'diarrhea' | 'danger'

interface StatusBadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
  icon?: React.ReactNode
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-gray-100 text-gray-800',
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-blue-100 text-blue-800',
  ready: 'bg-green-100 text-green-800',
  resolved: 'bg-green-100 text-green-800',
  active: 'bg-purple-100 text-purple-800',
  completed: 'bg-gray-200 text-gray-800',
  fever: 'bg-blue-100 text-blue-800',
  headache: 'bg-red-100 text-red-800',
  diarrhea: 'bg-orange-100 text-orange-800',
  danger: 'bg-red-100 text-red-800',
}

export const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ variant = 'default', children, className, icon }, ref) => (
    <div 
      ref={ref} 
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
        variantStyles[variant],
        className
      )}
    >
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </div>
  )
)

StatusBadge.displayName = 'StatusBadge'
