import { api } from './api'
import type { Appointment } from '@/types'

export const appointmentService = {
  myAppointments: (): Promise<Appointment[]> =>
    api.get('/api/clients/appointments').then((r) => r.data),
  myHistory: (): Promise<Appointment[]> =>
    api.get('/api/clients/history').then((r) => r.data),
  create: (body: {
    clientId: number
    barberId: number
    serviceId: number
    date: string
    startTime: string
  }): Promise<Appointment> =>
    api.post('/api/clients/appointments', body).then((r) => r.data),
  cancel: (id: number, observation?: string): Promise<void> =>
    api.delete(`/api/clients/appointments/${id}`, { data: observation != null ? { observation } : undefined }),
  acceptProposal: (id: number): Promise<Appointment> =>
    api.put(`/api/clients/appointments/${id}/accept-proposal`).then((r) => r.data),
  rejectProposal: (id: number): Promise<void> =>
    api.put(`/api/clients/appointments/${id}/reject-proposal`),
  reschedule: (
    id: number,
    body: { newDate: string; newStartTime: string; observation?: string }
  ): Promise<Appointment> =>
    api.put(`/api/clients/appointments/${id}/reschedule`, body).then((r) => r.data),
  barberAppointments: (): Promise<Appointment[]> =>
    api.get('/api/barbers/appointments').then((r) => r.data),
  adminList: (): Promise<Appointment[]> =>
    api.get('/api/admin/appointments').then((r) => r.data),
}
