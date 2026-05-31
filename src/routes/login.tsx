import { Link, useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '@/lib/auth/use-auth'

export function LoginRoute() {
  const navigate = useNavigate()
  const loginAsStudent = useAuthStore((state) => state.loginAsStudent)

  return (
    <div className="page-wrap" style={{ display: 'grid', placeItems: 'center', padding: 20 }}>
      <div style={{ width: 'min(100%, 480px)' }} className="stack">
        <div className="hero-kicker">TrainFlow</div>
        <div className="display-title">Bem-vindo</div>
        <p className="muted">Enviaremos um link de acesso para o seu email.</p>
        <div className="glass-card" style={{ padding: 24 }}>
          <label className="tiny-label">Seu email</label>
          <input className="input" defaultValue="lucas@trainflow.app" type="email" />
          <div style={{ height: 16 }} />
          <button
            className="button-primary"
            onClick={() => {
              loginAsStudent()
              void navigate({ to: '/welcome' })
            }}
            style={{ width: '100%' }}
            type="button"
          >
            Entrar <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <Link className="button-ghost" style={{ justifySelf: 'center' }} to="/t/login">
          Sou personal trainer
        </Link>
      </div>
    </div>
  )
}
