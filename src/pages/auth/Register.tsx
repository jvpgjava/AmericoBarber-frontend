import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '@/context/AuthContext'
import { authService } from '@/services/authService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface FormData {
  name: string
  email: string
  cpf: string
  phone: string
  password: string
}

export function Register() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    setError(null)
    setLoading(true)
    try {
      const res = await authService.register({ ...data, role: 'ROLE_CLIENT' })
      login(res)
      navigate('/', { replace: true })
    } catch (e: unknown) {
      setError(
        (e as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Falha no cadastro'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm border border-gold/30 rounded-lg p-6">
        <h1 className="text-xl font-semibold text-gold mb-6 text-center">Cadastro</h1>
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
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <Button type="submit" className="w-full" loading={loading}>
            Cadastrar
          </Button>
        </form>
        <p className="mt-4 text-center text-white/60 text-sm">
          Já tem conta? <Link to="/login" className="text-gold hover:underline">Entrar</Link>
        </p>
      </div>
    </div>
  )
}
