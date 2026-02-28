import { SelectHTMLAttributes, forwardRef } from 'react'

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className = '', children, ...props }, ref) => (
    <select
      ref={ref}
      className={`w-full px-4 py-2 bg-black border border-gold/30 rounded text-white focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold ${className}`}
      {...props}
    >
      {children}
    </select>
  )
)
Select.displayName = 'Select'
