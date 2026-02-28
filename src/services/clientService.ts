import { api } from './api'
import type { User } from '@/types'

export const clientService = {
  getProfile: (): Promise<User> => api.get('/api/clients/profile').then((r) => r.data),
  getBarberDateOff: (barberId: number): Promise<string[]> =>
    api.get(`/api/clients/barbers/${barberId}/date-off`).then((r) => r.data),
}
