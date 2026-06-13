import React from 'react'
import { cn } from '@/utils/cn'

interface FormFieldProps {
  label: string
  error?: string
  required?: boolean
  helperText?: string
  children: React.ReactNode
  className?: string
}

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  ({ label, error, required = false, helperText, children, className }, ref) => (
    <div ref={ref} className={cn('flex flex-col gap-2', className)}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
      {helperText && !error && <p className="text-xs text-gray-500">{helperText}</p>}
    </div>
  )
)

FormField.displayName = 'FormField'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500',
        'focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent',
        'disabled:bg-gray-100 disabled:cursor-not-allowed',
        error && 'border-red-500 focus:ring-red-600',
        className
      )}
      {...props}
    />
  )
)

Input.displayName = 'Input'

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ error, className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500',
        'focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent',
        'disabled:bg-gray-100 disabled:cursor-not-allowed resize-none',
        error && 'border-red-500 focus:ring-red-600',
        className
      )}
      {...props}
    />
  )
)

TextArea.displayName = 'TextArea'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
  options: Array<{ value: string; label: string }>
  placeholder?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ error, options, placeholder, className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-900 bg-white',
        'focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent',
        'disabled:bg-gray-100 disabled:cursor-not-allowed',
        error && 'border-red-500 focus:ring-red-600',
        className
      )}
      {...props}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
)

Select.displayName = 'Select'
