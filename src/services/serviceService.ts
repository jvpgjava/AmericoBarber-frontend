import { api } from './api'
import { clientService } from './clientService'
import type { User, Service } from '@/types'

export const serviceService = {
  listBarbers: (): Promise<User[]> => api.get('/api/clients/barbers').then((r) => r.data),
  listByBarber: (barberId: number): Promise<Service[]> =>
    api.get(`/api/clients/barbers/${barberId}/services`).then((r) => r.data),
  getBarberDateOff: (barberId: number): Promise<string[]> =>
    clientService.getBarberDateOff(barberId),
}
