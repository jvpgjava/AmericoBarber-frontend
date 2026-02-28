import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useForm } from 'react-hook-form'
import { serviceService } from '@/services/serviceService'
import { appointmentService } from '@/services/appointmentService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import type { User, Service } from '@/types'

interface FormData {
  barberId: string
  serviceId: string
  date: string
  startTime: string
}

export function ClientSchedule() {
  const { userId } = useAuth()
  const [barbers, setBarbers] = useState<User[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [datesOff, setDatesOff] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, watch, setValue } = useForm<FormData>()
  const barberId = watch('barberId')
  const selectedDate = watch('date')

  const today = (() => {
    const d = new Date()
    return d.toISOString().slice(0, 10)
  })()

  const minTime =
    selectedDate === today
      ? (() => {
          const n = new Date()
          const h = n.getHours()
          const m = n.getMinutes()
          return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
        })()
      : undefined

  useEffect(() => {
    serviceService.listBarbers().then(setBarbers)
  }, [])

  useEffect(() => {
    if (!barberId) {
      setServices([])
      setDatesOff([])
      return
    }
    const id = Number(barberId)
    serviceService.listByBarber(id).then(setServices)
    serviceService.getBarberDateOff(id).then(setDatesOff).catch(() => setDatesOff([]))
    setValue('serviceId', '')
  }, [barberId, setValue])

  const onSubmit = async (data: FormData) => {
    if (!userId) return
    setError(null)
    if (datesOff.includes(data.date)) {
      setError('O barbeiro não atende nesta data. Escolha outro dia.')
      return
    }
    if (data.date < today) {
      setError('Não é possível agendar em data passada.')
      return
    }
    if (data.date === today && data.startTime && minTime && data.startTime < minTime) {
      setError('Escolha um horário futuro.')
      return
    }
    setLoading(true)
    setSuccess(false)
    try {
      await appointmentService.create({
        clientId: userId,
        barberId: Number(data.barberId),
        serviceId: Number(data.serviceId),
        date: data.date,
        startTime: data.startTime,
      })
      setSuccess(true)
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Erro ao agendar.')
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gold mb-6">Agendar horário</h1>
      <Card className="max-w-md">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm text-white/80 mb-1">Barbeiro</label>
            <Select {...register('barberId', { required: true })}>
              <option value="">Selecione</option>
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Serviço</label>
            <Select {...register('serviceId', { required: true })}>
              <option value="">Selecione</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} – R$ {s.price}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Data</label>
            <Input type="date" min={today} {...register('date', { required: true })} />
            {datesOff.length > 0 && (
              <p className="text-white/60 text-xs mt-1">
                O barbeiro não atende nas datas: {datesOff.slice(0, 5).join(', ')}
                {datesOff.length > 5 ? '...' : ''}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Horário</label>
            <Input type="time" min={minTime} {...register('startTime', { required: true })} />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          {success && <p className="text-green-400 text-sm">Agendamento realizado.</p>}
          <Button type="submit" loading={loading}>
            Agendar
          </Button>
        </form>
      </Card>
    </div>
  )
}
