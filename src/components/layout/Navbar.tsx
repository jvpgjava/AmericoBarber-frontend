import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export function Navbar() {
  const { name, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="h-14 border-b border-gold/30 flex items-center justify-between px-6 bg-black">
      <span className="text-white/80">{name ?? 'Usuário'}</span>
      <button
        type="button"
        onClick={handleLogout}
        className="px-4 py-2 text-gold hover:bg-gold/10 rounded transition-colors"
      >
        Sair
      </button>
    </header>
  )
}
