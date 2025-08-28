import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export default function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const baseClasses = 'font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-calm-blue-600 hover:bg-calm-blue-700 text-white focus:ring-calm-blue-500',
    secondary: 'bg-calm-teal-600 hover:bg-calm-teal-700 text-white focus:ring-calm-teal-500',
    outline: 'border-2 border-calm-blue-600 text-calm-blue-600 hover:bg-calm-blue-50 focus:ring-calm-blue-500',
    ghost: 'text-calm-blue-600 hover:bg-calm-blue-50 focus:ring-calm-blue-500'
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  }
  
  return (
    <button
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}