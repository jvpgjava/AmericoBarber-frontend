import { api } from './api'
import type { User, Service, Appointment } from '@/types'

export const adminService = {
  createBarber: (body: {
    name: string
    email: string
    cpf: string
    phone: string
    password: string
  }): Promise<User> => api.post('/api/admin/barbers', body).then((r) => r.data),
  updateUser: (id: number, body: Partial<{ name: string; email: string; phone: string; password: string; active: boolean; assignedBarberId: number | null }>): Promise<User> =>
    api.put(`/api/admin/users/${id}`, body).then((r) => r.data),
  listBarbers: (): Promise<User[]> => api.get('/api/admin/barbers').then((r) => r.data),
  listClients: (): Promise<User[]> => api.get('/api/admin/clients').then((r) => r.data),
  createService: (body: { name: string; price: number; durationMinutes?: number; description?: string; barberId: number }): Promise<Service> =>
    api.post('/api/admin/services', body).then((r) => r.data),
  updateService: (id: number, body: Partial<{ name: string; price: number; durationMinutes?: number; description?: string; active: boolean; barberId: number }>): Promise<Service> =>
    api.put(`/api/admin/services/${id}`, body).then((r) => r.data),
  listServices: (): Promise<Service[]> => api.get('/api/admin/services').then((r) => r.data),
  listAppointments: (): Promise<Appointment[]> => api.get('/api/admin/appointments').then((r) => r.data),
}
