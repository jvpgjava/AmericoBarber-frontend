import { useEffect, useState } from 'react'
import { adminService } from '@/services/adminService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { Table, TableRow, TableCell } from '@/components/ui/Table'
import type { User } from '@/types'

export function AdminClients() {
  const [list, setList] = useState<User[]>([])
  const [barbers, setBarbers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [editModal, setEditModal] = useState<User | null>(null)
  const [editForm, setEditForm] = useState<{ name: string; email: string; phone: string; active: boolean; assignedBarberId: string }>({ name: '', email: '', phone: '', active: true, assignedBarberId: '' })
  const [saving, setSaving] = useState(false)

  const load = () => adminService.listClients().then(setList)

  useEffect(() => {
    load().finally(() => setLoading(false))
    adminService.listBarbers().then(setBarbers)
  }, [])

  const openEdit = (u: User) => {
    setEditModal(u)
    setEditForm({
      name: u.name,
      email: u.email,
      phone: u.phone,
      active: u.active ?? true,
      assignedBarberId: u.assignedBarberId != null ? String(u.assignedBarberId) : '',
    })
  }

  const saveEdit = async () => {
    if (!editModal) return
    setSaving(true)
    try {
      await adminService.updateUser(editModal.id, {
        name: editForm.name,
        email: editForm.email,
        phone: editForm.phone,
        active: editForm.active,
        assignedBarberId: editForm.assignedBarberId === '' ? null : Number(editForm.assignedBarberId),
      })
      setEditModal(null)
      load()
    } finally {
      setSaving(false)
    }
  }

  const barberName = (id: number | null | undefined) => {
    if (id == null) return '—'
    const b = barbers.find((x) => x.id === id)
    return b ? b.name : `#${id}`
  }

  if (loading) return <p className="text-white/80">Carregando...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gold mb-6">Clientes</h1>
      <Card>
        {list.length === 0 ? (
          <p className="text-white/80">Nenhum cliente.</p>
        ) : (
          <Table headers={['Nome', 'Email', 'CPF', 'Telefone', 'Barbeiro', 'Ativo', 'Ações']}>
            {list.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.cpf}</TableCell>
                <TableCell>{u.phone}</TableCell>
                <TableCell>{barberName(u.assignedBarberId)}</TableCell>
                <TableCell>{u.active ? 'Sim' : 'Não'}</TableCell>
                <TableCell>
                  <Button variant="secondary" onClick={() => openEdit(u)}>
                    Editar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={!!editModal} onClose={() => setEditModal(null)} title="Editar cliente">
        {editModal && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white/80 mb-1">Nome</label>
              <Input
                value={editForm.name}
                onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm text-white/80 mb-1">Email</label>
              <Input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm text-white/80 mb-1">Telefone</label>
              <Input
                value={editForm.phone}
                onChange={(e) => setEditForm((prev) => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm text-white/80 mb-1">Barbeiro vinculado</label>
              <Select
                value={editForm.assignedBarberId}
                onChange={(e) => setEditForm((prev) => ({ ...prev, assignedBarberId: e.target.value }))}
              >
                <option value="">Nenhum</option>
                {barbers.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </Select>
              <p className="text-white/60 text-xs mt-1">Cliente só poderá agendar com o barbeiro escolhido.</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="active"
                checked={editForm.active}
                onChange={(e) => setEditForm((prev) => ({ ...prev, active: e.target.checked }))}
                className="rounded border-gold/30"
              />
              <label htmlFor="active" className="text-white/80">
                Ativo
              </label>
            </div>
            <Button onClick={saveEdit} loading={saving}>
              Salvar
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
