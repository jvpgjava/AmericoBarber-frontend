import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { LoginResponse, UserRole } from '@/types'

interface AuthState {
  token: string | null
  userId: number | null
  name: string | null
  email: string | null
  role: UserRole | null
  isBarber: boolean
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  login: (data: LoginResponse) => void
  logout: () => void
  hasRole: (role: UserRole) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'americobarber_user'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    token: null,
    userId: null,
    name: null,
    email: null,
    role: null,
    isBarber: false,
    isAuthenticated: false,
  })

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const data = JSON.parse(raw) as LoginResponse
        setState({
          token: data.token,
          userId: data.userId,
          name: data.name,
          email: data.email,
          role: data.role,
          isBarber: data.isBarber ?? false,
          isAuthenticated: true,
        })
      } catch {
        localStorage.removeItem(STORAGE_KEY)
        localStorage.removeItem('token')
      }
    }
  }, [])

  const login = useCallback((data: LoginResponse) => {
    localStorage.setItem('token', data.token)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setState({
      token: data.token,
      userId: data.userId,
      name: data.name,
      email: data.email,
      role: data.role,
      isBarber: data.isBarber ?? false,
      isAuthenticated: true,
    })
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem(STORAGE_KEY)
    setState({
      token: null,
      userId: null,
      name: null,
      email: null,
      role: null,
      isBarber: false,
      isAuthenticated: false,
    })
  }, [])

  const hasRole = useCallback(
    (role: UserRole) => state.role === role,
    [state.role]
  )

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    hasRole,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
