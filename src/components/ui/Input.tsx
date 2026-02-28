import { InputHTMLAttributes, forwardRef } from 'react'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={`w-full px-4 py-2 bg-black border border-gold/30 rounded text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold ${className}`}
      {...props}
    />
  )
)
Input.displayName = 'Input'
