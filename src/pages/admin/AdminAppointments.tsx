import { useEffect, useState } from 'react'
import { adminService } from '@/services/adminService'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Table, TableRow, TableCell } from '@/components/ui/Table'
import type { Appointment } from '@/types'

export function AdminAppointments() {
  const [list, setList] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminService.listAppointments().then(setList).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-white/80">Carregando...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gold mb-6">Agendamentos</h1>
      <Card>
        {list.length === 0 ? (
          <p className="text-white/80">Nenhum agendamento.</p>
        ) : (
          <Table headers={['Data', 'Horário', 'Cliente', 'Barbeiro', 'Serviço', 'Status']}>
            {list.map((a) => (
              <TableRow key={a.id}>
                <TableCell>{a.date}</TableCell>
                <TableCell>{a.startTime}</TableCell>
                <TableCell>{a.clientName}</TableCell>
                <TableCell>{a.barberName}</TableCell>
                <TableCell>{a.serviceName}</TableCell>
                <TableCell>
                  <Badge status={a.status}>{a.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        )}
      </Card>
    </div>
  )
}
