# Plano: TrainFlow - Frontend Completo com Mocks

## Visão Geral

Finalizar o app TrainFlow frontend completamente funcional com dados mock (moch), garantindo que todas as rotas, interações e fluxos funcionem corretamente sem depender de backend real.

## Estado Atual

### ✅ Já Implementado
- [x] Projeto Vite + React + TypeScript configurado
- [x] TanStack Router com 20+ rotas
- [x] Design system baseado no Stitch (CSS completo)
- [x] Componentes UI base (GlassCard, MetricCard, BottomNav, etc.)
- [x] Dados mock básicos (student, trainer, plans, exercises)
- [x] Sistema de avaliação física com cálculos reais
- [x] Workout player funcional com timer
- [x] Build de produção funcionando

### ⚠️ Verificar/Completar
- [ ] Todas as rotas renderizam corretamente
- [ ] Navegação entre telas funcional
- [ ] Dados mock completos em todas as telas
- [ ] Interações de botões e formulários
- [ ] Estados vazios e loading
- [ ] Responsividade mobile

## Fase 1: Validação e Correções

### 1.1 Verificar Build e Rotas
- [ ] Executar `npm run build` e verificar erros
- [ ] Testar cada rota manualmente
- [ ] Verificar console por erros/warnings

### 1.2 Correções de Componentes
- [ ] Verificar todos os imports estão corretos
- [ ] Corrigir tipos TypeScript pendentes
- [ ] Ajustar estilos quebrados

## Fase 2: Completar Dados Mock

### 2.1 Mock de Sessões de Treino
Criar `/workspace/src/mocks/sessions.ts`:
```typescript
// 10+ sessões históricas completas
// Dados de volume, tempo, exercícios
// Datas variadas (últimos 30 dias)
```

### 2.2 Completar Mocks Existentes
- [ ] Expandir `mocks/student.ts` com mais dados
- [ ] Expandir `mocks/trainer.ts` com lista completa de alunos
- [ ] Expandir `mocks/plans.ts` com mais planos variados
- [ ] Expandir `mocks/exercises.ts` com 50+ exercícios

## Fase 3: Testar Fluxos Completos

### 3.1 Fluxo do Aluno
- [ ] Login → Welcome → Home
- [ ] Home → Workout → Confirmação
- [ ] Home → Chat → Mensagens
- [ ] Home → Profile → Dados

### 3.2 Fluxo do Personal
- [ ] Login → Dashboard
- [ ] Dashboard → Students → Detalhe
- [ ] Dashboard → Assessments → Form
- [ ] Dashboard → Plans → Builder
- [ ] Dashboard → Chat → Conversas

### 3.3 Testar Cálculos
- [ ] Avaliação física: IMC correto
- [ ] Avaliação física: % gordura
- [ ] Avaliação física: Somatotipo
- [ ] Workout: Timer funcional
- [ ] Workout: Cálculo de volume

## Fase 4: Estados e Feedback

### 4.1 Estados de Loading
- [ ] Skeleton screens nos cards
- [ ] Loading em botões de submit
- [ ] Loading em navegação

### 4.2 Estados Vazios
- [ ] Empty state quando não há dados
- [ ] Empty state quando lista vazia
- [ ] Mensagens amigáveis

### 4.3 Estados de Erro
- [ ] Error boundaries
- [ ] Toast notifications
- [ ] Retry buttons

## Fase 5: Polimentos Finais

### 5.1 Responsividade
- [ ] Mobile (320px - 428px) - perfeito
- [ ] Tablet (768px - 1024px) - adaptável
- [ ] Desktop (1200px+) - utilizável

### 5.2 Acessibilidade
- [ ] Contraste mínimo 4.5:1
- [ ] Foco visível em elementos interativos
- [ ] Labels em inputs
- [ ] Alt text em imagens

### 5.3 Performance
- [ ] Lazy loading de imagens
- [ ] Code splitting por rota
- [ ] Bundle size < 500KB (gzipped)

## Checklist Final

### Antes do Build
- [ ] Todas as rotas testadas
- [ ] Nenhum erro no console
- [ ] Nenhum warning crítico
- [ ] Dados mock completos
- [ ] Todas as interações funcionando

### Build e Deploy
- [ ] `npm run build` sem erros
- [ ] `npm run preview` funcionando
- [ ] Arquivos gerados em `/dist`
- [ ] Manifest e icons PWA presentes

## Notas

- **Prioridade**: Funcionalidade > Pixel Perfect > Animações
- **Mobile First**: Todas as telas otimizadas para 375px-428px
- **Mock Completo**: App deve funcionar 100% sem backend
