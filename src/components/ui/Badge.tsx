import { HTMLAttributes } from 'react'

import type { AppointmentStatus } from '@/types'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status?: AppointmentStatus
}

const statusColors: Record<AppointmentStatus, string> = {
  AGENDADO: 'bg-gold/20 text-gold',
  CANCELADO: 'bg-red-500/20 text-red-400',
  FINALIZADO: 'bg-green-500/20 text-green-400',
  CANCELADO_POR_BARBEIRO: 'bg-red-500/20 text-red-400',
  CANCELADO_POR_CLIENTE: 'bg-red-500/20 text-red-400',
  PROPOSTA_REAGENDAMENTO: 'bg-amber-500/20 text-amber-400',
}

export function Badge({ status, className = '', children, ...props }: BadgeProps) {
  const color = status ? statusColors[status] : 'bg-gold/20 text-gold'
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-sm font-medium ${color} ${className}`}
      {...props}
    >
      {children ?? status}
    </span>
  )
}
