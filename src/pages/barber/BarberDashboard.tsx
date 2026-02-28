import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { barberService } from '@/services/barberService'
import { Card } from '@/components/ui/Card'
import type { User, Appointment } from '@/types'

export function BarberDashboard() {
  const [profile, setProfile] = useState<User | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [clientsCount, setClientsCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([barberService.profile(), barberService.myAppointments(), barberService.listMyClients()])
      .then(([p, a, clients]) => {
        setProfile(p)
        setAppointments(a)
        setClientsCount(clients.length)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-white/80">Carregando...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gold mb-6">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 mb-6">
        <Card>
          <h2 className="text-gold font-medium mb-2">Meu perfil</h2>
          {profile && (
            <p className="text-white/80">
              {profile.name} – {profile.email}
            </p>
          )}
        </Card>
        <Card>
          <h2 className="text-gold font-medium mb-2">Agendamentos ativos</h2>
          <p className="text-white/80">{appointments.length} agendamento(s)</p>
          <Link to="/barber/appointments" className="text-gold hover:underline mt-2 inline-block">
            Ver todos
          </Link>
        </Card>
        <Card>
          <h2 className="text-gold font-medium mb-2">Meus clientes</h2>
          <p className="text-white/80">{clientsCount} cliente(s) vinculado(s)</p>
          <Link to="/barber/clients" className="text-gold hover:underline mt-2 inline-block">
            Ver lista
          </Link>
        </Card>
        <Card>
          <h2 className="text-gold font-medium mb-2">Serviços e disponibilidade</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            <Link
              to="/barber/availability"
              className="inline-block px-3 py-1.5 bg-gold/20 text-gold rounded font-medium hover:bg-gold/30"
            >
              Disponibilidade
            </Link>
            <Link
              to="/barber/services"
              className="inline-block px-3 py-1.5 bg-gold/20 text-gold rounded font-medium hover:bg-gold/30"
            >
              Meus serviços
            </Link>
          </div>
        </Card>
      </div>
      <div className="flex gap-2">
        <Link to="/barber/history" className="text-gold hover:underline">
          Ver histórico de agendamentos
        </Link>
      </div>
    </div>
  )
}
