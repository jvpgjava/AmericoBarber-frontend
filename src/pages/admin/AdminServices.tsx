import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { adminService } from '@/services/adminService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { Table, TableRow, TableCell } from '@/components/ui/Table'
import type { Service, User } from '@/types'

interface FormData {
  name: string
  price: number
  durationMinutes: number
  description: string
  barberId: number
}

export function AdminServices() {
  const [list, setList] = useState<Service[]>([])
  const [barbers, setBarbers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, reset } = useForm<FormData>()

  const load = () => adminService.listServices().then(setList)

  useEffect(() => {
    load().finally(() => setLoading(false))
    adminService.listBarbers().then(setBarbers)
  }, [])

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    try {
      await adminService.createService({
        name: data.name,
        price: data.price,
        durationMinutes: data.durationMinutes || undefined,
        description: data.description || undefined,
        barberId: data.barberId,
      })
      setModalOpen(false)
      reset()
      load()
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p className="text-white/80">Carregando...</p>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gold">Serviços</h1>
        <Button onClick={() => setModalOpen(true)}>Novo serviço</Button>
      </div>
      <Card>
        {list.length === 0 ? (
          <p className="text-white/80">Nenhum serviço.</p>
        ) : (
          <Table headers={['Nome', 'Preço', 'Duração', 'Barbeiro', 'Ativo']}>
            {list.map((s) => (
              <TableRow key={s.id}>
                <TableCell>{s.name}</TableCell>
                <TableCell>R$ {s.price}</TableCell>
                <TableCell>{s.durationMinutes ?? '-'} min</TableCell>
                <TableCell>{s.barberName}</TableCell>
                <TableCell>{s.active ? 'Sim' : 'Não'}</TableCell>
              </TableRow>
            ))}
          </Table>
        )}
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Novo serviço">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm text-white/80 mb-1">Nome</label>
            <Input {...register('name', { required: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Preço</label>
            <Input type="number" step="0.01" {...register('price', { required: true, valueAsNumber: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Duração (min)</label>
            <Input type="number" {...register('durationMinutes', { valueAsNumber: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Descrição</label>
            <Input {...register('description')} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Barbeiro</label>
            <Select {...register('barberId', { required: true, valueAsNumber: true })}>
              <option value="">Selecione</option>
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </Select>
          </div>
          <Button type="submit" loading={submitting}>
            Cadastrar
          </Button>
        </form>
      </Modal>
    </div>
  )
}
