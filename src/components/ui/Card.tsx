import { HTMLAttributes } from 'react'

export function Card({ className = '', children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-black border border-gold/30 rounded-lg p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
