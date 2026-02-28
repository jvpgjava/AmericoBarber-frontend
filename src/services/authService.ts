import { api } from './api'
import type { LoginResponse } from '@/types'

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>('/api/auth/login', { email, password })
    return data
  },
  register: async (body: {
    name: string
    email: string
    cpf: string
    phone: string
    password: string
    role: string
  }): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>('/api/auth/register', body)
    return data
  },
}
