import { useState } from 'react'
import { AppShell } from '@/components/ui/app-shell'
import { GlassCard } from '@/components/ui/glass-card'
import { PrimaryButton, SecondaryButton } from '@/components/ui/primary-button'
import { StatusChip } from '@/components/ui/status-chip'
import { RoleGuard } from '@/lib/auth/guards'
import { createNewStudent } from '@/api/auth/new-student'
import { defaultAssessment } from '@/features/assessment/form-schema'
import { useAssessmentPreview } from '@/features/assessment/use-assessment-preview'
import type { AssessmentInput } from '@/features/assessment/types'

const nav = [
  { to: '/t/dashboard', label: 'Home', icon: 'home' },
  { to: '/t/students', label: 'Alunos', icon: 'group' },
  { to: '/t/chat', label: 'Chat', icon: 'chat_bubble' },
  { to: '/t/plans/plan-a', label: 'Treinos', icon: 'fitness_center' },
]

export function TrainerAssessmentRoute() {
  const [form, setForm] = useState<AssessmentInput>(defaultAssessment)
  const [savedMessage, setSavedMessage] = useState('')
  const preview = useAssessmentPreview(form)

  const updateField = <K extends keyof AssessmentInput>(key: K, value: AssessmentInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  return (
    <RoleGuard role="trainer">
      <AppShell title="TRAINFLOW" navItems={nav} compact>
        <section className="stack">
          <div>
            <div className="hero-kicker">Nova avaliacao fisica</div>
            <div className="screen-title">Pollock 7 dobras</div>
          </div>
          <GlassCard style={{ padding: 24 }}>
            <div className="section-title">Identificacao</div>
            <div className="form-grid" style={{ marginTop: 16 }}>
              <div>
                <label className="tiny-label">Nome completo</label>
                <input className="input" onChange={(event) => updateField('fullName', event.target.value)} value={form.fullName} />
              </div>
              <div>
                <label className="tiny-label">Email</label>
                <input className="input" onChange={(event) => updateField('email', event.target.value)} value={form.email} />
              </div>
              <div className="grid-3">
                <div>
                  <label className="tiny-label">Idade</label>
                  <input className="input" onChange={(event) => updateField('age', Number(event.target.value))} type="number" value={form.age} />
                </div>
                <div>
                  <label className="tiny-label">Sexo</label>
                  <select className="select" onChange={(event) => updateField('sex', event.target.value as AssessmentInput['sex'])} value={form.sex}>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                  </select>
                </div>
              </div>
            </div>
          </GlassCard>
          <GlassCard style={{ padding: 24 }}>
            <div className="section-title">Dados basicos</div>
            <div className="grid-2" style={{ marginTop: 16 }}>
              <div>
                <label className="tiny-label">Peso (kg)</label>
                <input className="input" onChange={(event) => updateField('weightKg', Number(event.target.value))} type="number" value={form.weightKg} />
              </div>
              <div>
                <label className="tiny-label">Altura (cm)</label>
                <input className="input" onChange={(event) => updateField('heightCm', Number(event.target.value))} type="number" value={form.heightCm} />
              </div>
              <div>
                <label className="tiny-label">Cintura (cm)</label>
                <input className="input" onChange={(event) => updateField('waistCm', Number(event.target.value))} type="number" value={form.waistCm} />
              </div>
              <div>
                <label className="tiny-label">Quadril (cm)</label>
                <input className="input" onChange={(event) => updateField('hipCm', Number(event.target.value))} type="number" value={form.hipCm} />
              </div>
            </div>
          </GlassCard>
          <GlassCard style={{ padding: 24 }}>
            <div className="section-title">Dobras cutaneas</div>
            <div className="grid-2" style={{ marginTop: 16 }}>
              {([
                ['chest', 'Peitoral'],
                ['midaxillary', 'Axilar media'],
                ['triceps', 'Triceps'],
                ['subscapular', 'Subescapular'],
                ['abdomen', 'Abdomen'],
                ['suprailiac', 'Suprailiaca'],
                ['thigh', 'Coxa'],
              ] as const).map(([key, label]) => (
                <div key={key}>
                  <label className="tiny-label">{label}</label>
                  <input className="input" onChange={(event) => updateField(key, Number(event.target.value))} type="number" value={form[key]} />
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="hero-card">
            <div className="space-between"><div className="section-title">Preview provisiorio</div><StatusChip tone="lime">Tempo real</StatusChip></div>
            <div className="grid-4" style={{ marginTop: 16 }}>
              <div><div className="muted">IMC</div><div className="metric-value">{preview.bmi.toFixed(1)}</div></div>
              <div><div className="muted">% Gordura</div><div className="metric-value">{preview.bodyFatPct.toFixed(1)}%</div></div>
              <div><div className="muted">Massa magra</div><div className="metric-value">{preview.leanMass.toFixed(1)}kg</div></div>
              <div><div className="muted">RCQ</div><div className="metric-value">{preview.whr.toFixed(2)}</div></div>
            </div>
            <div style={{ marginTop: 20 }} className="section-title">{preview.somatotypeLabel}</div>
            <p className="subtle">{preview.orientation.summary}</p>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              {preview.orientation.highlights.map((item) => <StatusChip key={item}>{item}</StatusChip>)}
            </div>
          </GlassCard>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <PrimaryButton
              onClick={async () => {
                const result = await createNewStudent(form)
                setSavedMessage(`Avaliacao salva. Convite enviado para ${result.email}.`)
              }}
              type="button"
            >
              Salvar e enviar convite
            </PrimaryButton>
            <SecondaryButton onClick={() => setForm(defaultAssessment)} type="button">Descartar rascunho</SecondaryButton>
          </div>
          {savedMessage ? <GlassCard style={{ padding: 16 }}>{savedMessage}</GlassCard> : null}
        </section>
      </AppShell>
    </RoleGuard>
  )
}
