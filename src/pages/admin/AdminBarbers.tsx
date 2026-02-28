import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { adminService } from '@/services/adminService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { Table, TableRow, TableCell } from '@/components/ui/Table'
import type { User } from '@/types'

interface FormData {
  name: string
  email: string
  cpf: string
  phone: string
  password: string
}

export function AdminBarbers() {
  const [list, setList] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { name: '', email: '', cpf: '', phone: '', password: '' },
  })

  const load = () => adminService.listBarbers().then(setList)

  useEffect(() => {
    load().finally(() => setLoading(false))
  }, [])

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    try {
      await adminService.createBarber(data)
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
        <h1 className="text-2xl font-semibold text-gold">Barbeiros</h1>
        <Button onClick={() => setModalOpen(true)}>Novo barbeiro</Button>
      </div>
      <Card>
        {list.length === 0 ? (
          <p className="text-white/80">Nenhum barbeiro.</p>
        ) : (
          <Table headers={['Nome', 'Email', 'Telefone', 'Ativo']}>
            {list.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.phone}</TableCell>
                <TableCell>{u.active ? 'Sim' : 'Não'}</TableCell>
              </TableRow>
            ))}
          </Table>
        )}
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Novo barbeiro">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm text-white/80 mb-1">Nome</label>
            <Input {...register('name', { required: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Email</label>
            <Input type="email" {...register('email', { required: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">CPF</label>
            <Input {...register('cpf', { required: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Telefone</label>
            <Input {...register('phone', { required: true })} />
          </div>
          <div>
            <label className="block text-sm text-white/80 mb-1">Senha</label>
            <Input type="password" {...register('password', { required: true, minLength: 6 })} />
          </div>
          <Button type="submit" loading={submitting}>
            Cadastrar
          </Button>
        </form>
      </Modal>
    </div>
  )
}
