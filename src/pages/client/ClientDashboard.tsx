import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { clientService } from '@/services/clientService'
import { appointmentService } from '@/services/appointmentService'
import { Card } from '@/components/ui/Card'
import type { User, Appointment } from '@/types'

export function ClientDashboard() {
  const [profile, setProfile] = useState<User | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([clientService.getProfile(), appointmentService.myAppointments()])
      .then(([p, a]) => {
        setProfile(p)
        setAppointments(a)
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
          <h2 className="text-gold font-medium mb-2">Próximos agendamentos</h2>
          <p className="text-white/80">{appointments.length} agendamento(s)</p>
          <Link to="/client/appointments" className="text-gold hover:underline mt-2 inline-block">
            Ver todos
          </Link>
        </Card>
      </div>
      <Link
        to="/client/schedule"
        className="inline-block px-4 py-2 bg-gold text-black rounded font-medium hover:bg-gold/90"
      >
        Agendar horário
      </Link>
    </div>
  )
}
