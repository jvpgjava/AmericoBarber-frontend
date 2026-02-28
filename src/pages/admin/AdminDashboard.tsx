import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminService } from '@/services/adminService'
import { Card } from '@/components/ui/Card'

export function AdminDashboard() {
  const [counts, setCounts] = useState({ barbers: 0, clients: 0, services: 0, appointments: 0 })

  useEffect(() => {
    Promise.all([
      adminService.listBarbers(),
      adminService.listClients(),
      adminService.listServices(),
      adminService.listAppointments(),
    ]).then(([b, c, s, a]) => {
      setCounts({
        barbers: b.length,
        clients: c.length,
        services: s.length,
        appointments: a.length,
      })
    })
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gold mb-6">Dashboard Admin</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <p className="text-white/80 text-sm">Barbeiros</p>
          <p className="text-2xl font-semibold text-gold">{counts.barbers}</p>
          <Link to="/admin/barbers" className="text-gold hover:underline text-sm mt-2 inline-block">
            Gerenciar
          </Link>
        </Card>
        <Card>
          <p className="text-white/80 text-sm">Clientes</p>
          <p className="text-2xl font-semibold text-gold">{counts.clients}</p>
          <Link to="/admin/clients" className="text-gold hover:underline text-sm mt-2 inline-block">
            Gerenciar
          </Link>
        </Card>
        <Card>
          <p className="text-white/80 text-sm">Serviços</p>
          <p className="text-2xl font-semibold text-gold">{counts.services}</p>
          <Link to="/admin/services" className="text-gold hover:underline text-sm mt-2 inline-block">
            Gerenciar
          </Link>
        </Card>
        <Card>
          <p className="text-white/80 text-sm">Agendamentos</p>
          <p className="text-2xl font-semibold text-gold">{counts.appointments}</p>
          <Link to="/admin/appointments" className="text-gold hover:underline text-sm mt-2 inline-block">
            Gerenciar
          </Link>
        </Card>
      </div>
    </div>
  )
}
