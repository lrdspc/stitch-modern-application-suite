import { useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '@/lib/auth/use-auth'

export function TrainerLoginRoute() {
  const navigate = useNavigate()
  const loginAsTrainer = useAuthStore((state) => state.loginAsTrainer)

  return (
    <div className="page-wrap" style={{ display: 'grid', placeItems: 'center', padding: 20 }}>
      <div style={{ width: 'min(100%, 480px)' }} className="stack">
        <div className="hero-kicker">Area do personal</div>
        <div className="display-title">TrainFlow</div>
        <div className="glass-card" style={{ padding: 24 }}>
          <label className="tiny-label">Email do personal</label>
          <input className="input" defaultValue="marcos@trainflow.app" />
          <div style={{ height: 16 }} />
          <button
            className="button-primary"
            onClick={() => {
              loginAsTrainer()
              void navigate({ to: '/t/dashboard' })
            }}
            style={{ width: '100%' }}
            type="button"
          >
            Acessar
          </button>
        </div>
      </div>
    </div>
  )
}
