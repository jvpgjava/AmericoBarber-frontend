import { NavLink } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

const clientLinks = [
  { to: '/client', label: 'Dashboard' },
  { to: '/client/appointments', label: 'Meus agendamentos' },
  { to: '/client/schedule', label: 'Agendar horário' },
  { to: '/client/history', label: 'Histórico' },
]

const adminLinks = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/barbers', label: 'Barbeiros' },
  { to: '/admin/services', label: 'Serviços' },
  { to: '/admin/appointments', label: 'Agendamentos' },
  { to: '/admin/clients', label: 'Clientes' },
]

const barberLinks = [
  { to: '/barber', label: 'Dashboard' },
  { to: '/barber/appointments', label: 'Agendamentos' },
  { to: '/barber/clients', label: 'Meus clientes' },
  { to: '/barber/availability', label: 'Disponibilidade' },
  { to: '/barber/services', label: 'Meus serviços' },
  { to: '/barber/history', label: 'Histórico' },
]

export function Sidebar() {
  const { role, isBarber } = useAuth()
  const links =
    role === 'ROLE_ADMIN'
      ? (isBarber ? barberLinks : adminLinks)
      : clientLinks

  return (
    <aside className="w-56 bg-black border-r border-gold/30 flex flex-col">
      <div className="p-4 border-b border-gold/30">
        <span className="text-gold font-semibold text-lg">Américo Barber</span>
      </div>
      <nav className="flex-1 p-2">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/client' || to === '/admin' || to === '/barber'}
            className={({ isActive }) =>
              `block px-4 py-2 rounded mb-1 transition-colors ${
                isActive
                  ? 'bg-gold/20 text-gold'
                  : 'text-white/80 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
