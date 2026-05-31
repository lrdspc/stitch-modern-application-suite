export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="glass-card" style={{ padding: 24, textAlign: 'center' }}>
      <div className="section-title">{title}</div>
      <p className="muted">{description}</p>
    </div>
  )
}
