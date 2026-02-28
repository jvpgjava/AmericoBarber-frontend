export type UserRole = 'ROLE_ADMIN' | 'ROLE_CLIENT'

export type AppointmentStatus =
  | 'AGENDADO'
  | 'CANCELADO'
  | 'FINALIZADO'
  | 'CANCELADO_POR_BARBEIRO'
  | 'CANCELADO_POR_CLIENTE'
  | 'PROPOSTA_REAGENDAMENTO'

export interface User {
  id: number
  name: string
  email: string
  cpf: string
  phone: string
  role: UserRole
  active: boolean
  createdAt: string
  assignedBarberId?: number | null
  isBarber?: boolean
}

export interface LoginResponse {
  token: string
  type: string
  userId: number
  name: string
  email: string
  role: UserRole
  isBarber?: boolean
}

export interface Service {
  id: number
  name: string
  price: number
  durationMinutes?: number
  description?: string
  active: boolean
  barberId: number
  barberName: string
}

export interface Appointment {
  id: number
  clientId: number
  clientName: string
  barberId: number
  barberName: string
  serviceId: number
  serviceName: string
  date: string
  startTime: string
  endTime: string
  status: AppointmentStatus
  observation?: string | null
  barberMessage?: string | null
  proposedDate?: string | null
  proposedStartTime?: string | null
  proposedEndTime?: string | null
  createdAt: string
}

export interface Availability {
  id: number
  barberId: number
  dayOfWeek: number
  startTime: string
  endTime: string
}
