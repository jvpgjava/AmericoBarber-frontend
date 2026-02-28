import { api } from './api'
import type { User, Appointment, Availability, Service } from '@/types'

export const barberService = {
  profile: (): Promise<User> => api.get('/api/barbers/profile').then((r) => r.data),
  myAppointments: (): Promise<Appointment[]> =>
    api.get('/api/barbers/appointments').then((r) => r.data),
  myHistory: (): Promise<Appointment[]> =>
    api.get('/api/barbers/history').then((r) => r.data),
  listMyClients: (): Promise<User[]> =>
    api.get('/api/barbers/clients').then((r) => r.data),
  cancelByBarber: (appointmentId: number, barberMessage?: string): Promise<void> =>
    api.delete(`/api/barbers/appointments/${appointmentId}`, { data: barberMessage != null ? { observation: barberMessage } : undefined }),
  proposeReschedule: (
    appointmentId: number,
    body: { proposedDate: string; proposedStartTime: string; barberMessage?: string }
  ): Promise<Appointment> =>
    api.put(`/api/barbers/appointments/${appointmentId}/propose-reschedule`, body).then((r) => r.data),
  getAvailability: (): Promise<Availability[]> =>
    api.get('/api/barbers/availability').then((r) => r.data),
  setAvailability: (body: { dayOfWeek: number; startTime: string; endTime: string }[]): Promise<Availability[]> =>
    api.put('/api/barbers/availability', body).then((r) => r.data),
  getDateOff: (): Promise<string[]> =>
    api.get('/api/barbers/date-off').then((r) => r.data),
  setDateOff: (datesOff: string[]): Promise<string[]> =>
    api.put('/api/barbers/date-off', { datesOff }).then((r) => r.data),
  listMyServices: (): Promise<Service[]> =>
    api.get('/api/barbers/services').then((r) => r.data),
  updateMyService: (
    serviceId: number,
    body: Partial<{ name: string; price: number; durationMinutes: number; description: string; active: boolean }>
  ): Promise<Service> =>
    api.put(`/api/barbers/services/${serviceId}`, body).then((r) => r.data),
}
