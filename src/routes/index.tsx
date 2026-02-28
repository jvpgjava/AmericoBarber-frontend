import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { Layout } from '@/components/layout/Layout'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { ClientDashboard } from '@/pages/client/ClientDashboard'
import { ClientAppointments } from '@/pages/client/ClientAppointments'
import { ClientHistory } from '@/pages/client/ClientHistory'
import { ClientSchedule } from '@/pages/client/ClientSchedule'
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminBarbers } from '@/pages/admin/AdminBarbers'
import { AdminServices } from '@/pages/admin/AdminServices'
import { AdminAppointments } from '@/pages/admin/AdminAppointments'
import { AdminClients } from '@/pages/admin/AdminClients'
import { BarberDashboard } from '@/pages/barber/BarberDashboard'
import { BarberAppointments } from '@/pages/barber/BarberAppointments'
import { BarberAvailability } from '@/pages/barber/BarberAvailability'
import { BarberHistory } from '@/pages/barber/BarberHistory'
import { BarberServices } from '@/pages/barber/BarberServices'
import { BarberClients } from '@/pages/barber/BarberClients'

function RoleRedirect() {
  const { role, isBarber, isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (role === 'ROLE_ADMIN') return <Navigate to={isBarber ? '/barber' : '/admin'} replace />
  return <Navigate to="/client" replace />
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <RoleRedirect /> },
      {
        path: 'client',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_CLIENT', 'ROLE_ADMIN']}>
            <ClientDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'client/appointments',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_CLIENT', 'ROLE_ADMIN']}>
            <ClientAppointments />
          </ProtectedRoute>
        ),
      },
      {
        path: 'client/history',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_CLIENT', 'ROLE_ADMIN']}>
            <ClientHistory />
          </ProtectedRoute>
        ),
      },
      {
        path: 'client/schedule',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_CLIENT', 'ROLE_ADMIN']}>
            <ClientSchedule />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/barbers',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
            <AdminBarbers />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/services',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
            <AdminServices />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/appointments',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
            <AdminAppointments />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/clients',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
            <AdminClients />
          </ProtectedRoute>
        ),
      },
      {
        path: 'barber',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']} requireBarber>
            <BarberDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: 'barber/appointments',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']} requireBarber>
            <BarberAppointments />
          </ProtectedRoute>
        ),
      },
      {
        path: 'barber/availability',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']} requireBarber>
            <BarberAvailability />
          </ProtectedRoute>
        ),
      },
      {
        path: 'barber/history',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']} requireBarber>
            <BarberHistory />
          </ProtectedRoute>
        ),
      },
      {
        path: 'barber/services',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']} requireBarber>
            <BarberServices />
          </ProtectedRoute>
        ),
      },
      {
        path: 'barber/clients',
        element: (
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']} requireBarber>
            <BarberClients />
          </ProtectedRoute>
        ),
      },
    ],
  },
])

export function Routes() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
