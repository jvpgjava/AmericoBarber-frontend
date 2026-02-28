import { useEffect, useState } from 'react'
import { appointmentService } from '@/services/appointmentService'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Table, TableRow, TableCell } from '@/components/ui/Table'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import type { Appointment } from '@/types'

export function ClientAppointments() {
  const [list, setList] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [cancelModal, setCancelModal] = useState<{ id: number; observation: string } | null>(null)
  const [rescheduleModal, setRescheduleModal] = useState<{
    id: number
    newDate: string
    newStartTime: string
    observation: string
  } | null>(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const today = new Date().toISOString().slice(0, 10)
  const now = new Date()
  const minTimeToday = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

  const load = () => appointmentService.myAppointments().then(setList)

  useEffect(() => {
    load().finally(() => setLoading(false))
  }, [])

  const getApiMessage = (err: unknown): string =>
    (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Erro ao processar. Tente novamente.'

  const handleAcceptProposal = async (id: number) => {
    setActionError(null)
    setActionLoading(true)
    try {
      await appointmentService.acceptProposal(id)
      load()
    } catch (e) {
      setActionError(getApiMessage(e))
    } finally {
      setActionLoading(false)
    }
  }

  const handleRejectProposal = async (id: number) => {
    if (!confirm('Rejeitar a proposta e cancelar o agendamento?')) return
    setActionError(null)
    setActionLoading(true)
    try {
      await appointmentService.rejectProposal(id)
      load()
    } catch (e) {
      setActionError(getApiMessage(e))
    } finally {
      setActionLoading(false)
    }
  }

  const handleCancel = async () => {
    if (!cancelModal) return
    setActionError(null)
    setActionLoading(true)
    try {
      await appointmentService.cancel(cancelModal.id, cancelModal.observation || undefined)
      setCancelModal(null)
      load()
    } catch (e) {
      setActionError(getApiMessage(e))
    } finally {
      setActionLoading(false)
    }
  }

  const handleReschedule = async () => {
    if (!rescheduleModal || !rescheduleModal.newDate || !rescheduleModal.newStartTime) return
    setActionError(null)
    setActionLoading(true)
    try {
      await appointmentService.reschedule(rescheduleModal.id, {
        newDate: rescheduleModal.newDate,
        newStartTime: rescheduleModal.newStartTime,
        observation: rescheduleModal.observation || undefined,
      })
      setRescheduleModal(null)
      load()
    } catch (e) {
      setActionError(getApiMessage(e))
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) return <p className="text-white/80">Carregando...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gold mb-6">Meus agendamentos</h1>
      {actionError && !cancelModal && !rescheduleModal && (
        <p className="text-red-400 text-sm mb-4">{actionError}</p>
      )}
      <Card>
        {list.length === 0 ? (
          <p className="text-white/80">Nenhum agendamento.</p>
        ) : (
          <Table headers={['Data', 'Horário', 'Barbeiro', 'Serviço', 'Status', 'Ações']}>
            {list.map((a) => (
              <TableRow key={a.id}>
                <TableCell>{a.date}</TableCell>
                <TableCell>{(a.startTime || '').slice(0, 5)}</TableCell>
                <TableCell>{a.barberName}</TableCell>
                <TableCell>{a.serviceName}</TableCell>
                <TableCell>
                  <Badge status={a.status}>{a.status}</Badge>
                  {a.status === 'PROPOSTA_REAGENDAMENTO' && (
                    <>
                      {a.barberMessage && <p className="text-white/60 text-sm mt-1">Barbeiro: {a.barberMessage}</p>}
                      {a.proposedDate && a.proposedStartTime && (
                        <p className="text-white/60 text-sm">
                          Proposta: {a.proposedDate} às {(a.proposedStartTime || '').slice(0, 5)}
                        </p>
                      )}
                    </>
                  )}
                </TableCell>
                <TableCell>
                  {a.status === 'PROPOSTA_REAGENDAMENTO' && (
                    <div className="flex gap-2 flex-wrap">
                      <Button
                        variant="secondary"
                        onClick={() => handleAcceptProposal(a.id)}
                        disabled={actionLoading}
                      >
                        Aceitar
                      </Button>
                      <Button variant="ghost" onClick={() => handleRejectProposal(a.id)} disabled={actionLoading}>
                        Rejeitar
                      </Button>
                    </div>
                  )}
                  {a.status === 'AGENDADO' && (
                    <div className="flex gap-2 flex-wrap">
                      <Button
                        variant="secondary"
                        onClick={() => {
                          const today = new Date().toISOString().slice(0, 10)
                          const now = new Date()
                          const defaultTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
                          const useDefault = !a.date || a.date < today
                          setRescheduleModal({
                            id: a.id,
                            newDate: useDefault ? today : a.date,
                            newStartTime: useDefault ? defaultTime : (a.startTime || '').slice(0, 5),
                            observation: '',
                          })
                        }}
                      >
                        Reagendar
                      </Button>
                      <Button variant="ghost" onClick={() => setCancelModal({ id: a.id, observation: '' })}>
                        Cancelar
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={!!cancelModal} onClose={() => { setCancelModal(null); setActionError(null) }} title="Cancelar agendamento">
        {cancelModal && (
          <div className="space-y-4">
            {actionError && <p className="text-red-400 text-sm">{actionError}</p>}
            <div>
              <label className="block text-sm text-white/80 mb-1">Observação (opcional)</label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-black border border-gold/30 rounded text-white"
                placeholder="Motivo do cancelamento"
                value={cancelModal.observation}
                onChange={(e) => setCancelModal((prev) => prev && { ...prev, observation: e.target.value })}
              />
            </div>
            <Button onClick={handleCancel} loading={actionLoading}>
              Confirmar cancelamento
            </Button>
          </div>
        )}
      </Modal>

      <Modal open={!!rescheduleModal} onClose={() => { setRescheduleModal(null); setActionError(null) }} title="Reagendar">
        {rescheduleModal && (
          <div className="space-y-4">
            {actionError && <p className="text-red-400 text-sm">{actionError}</p>}
            <div>
              <label className="block text-sm text-white/80 mb-1">Nova data</label>
              <Input
                type="date"
                min={today}
                value={rescheduleModal.newDate}
                onChange={(e) => setRescheduleModal((prev) => prev && { ...prev, newDate: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm text-white/80 mb-1">Novo horário</label>
              <Input
                type="time"
                min={rescheduleModal.newDate === today ? minTimeToday : undefined}
                value={rescheduleModal.newStartTime}
                onChange={(e) => setRescheduleModal((prev) => prev && { ...prev, newStartTime: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm text-white/80 mb-1">Observação (opcional)</label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-black border border-gold/30 rounded text-white"
                placeholder="Motivo do reagendamento"
                value={rescheduleModal.observation}
                onChange={(e) => setRescheduleModal((prev) => prev && { ...prev, observation: e.target.value })}
              />
            </div>
            <Button onClick={handleReschedule} loading={actionLoading}>
              Confirmar reagendamento
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
