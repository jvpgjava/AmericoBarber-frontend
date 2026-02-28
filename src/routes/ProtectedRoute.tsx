import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import type { UserRole } from '@/types'

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
  requireBarber?: boolean
}

export function ProtectedRoute({ children, allowedRoles, requireBarber }: ProtectedRouteProps) {
  const { isAuthenticated, role, isBarber } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />
  }

  if (requireBarber && role === 'ROLE_ADMIN' && !isBarber) {
    return <Navigate to="/admin" replace />
  }

  return <>{children}</>
}
