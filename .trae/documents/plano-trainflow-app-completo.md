# Plano: TrainFlow - App Completo com Dados Mock

## Visão Geral

Transformar os 21 arquivos HTML do Google Stitch em um aplicativo React + TypeScript + Vite totalmente funcional, com navegação completa, dados mock realistas e todas as interações implementadas.

## Estado Atual

- ✅ Projeto Vite + React + TypeScript configurado
- ✅ TanStack Router instalado
- ✅ Design system baseado no Stitch criado
- ✅ 21 telas HTML do Stitch disponíveis como referência visual
- ⚠️ Necessário: Implementar todas as rotas, componentes, dados mock e interações

## Fase 1: Infraestrutura e Configuração

### 1.1 Verificar e Ajustar Configurações
- [ ] Verificar `vite.config.ts` com alias @/src
- [ ] Confirmar `tsconfig.json` paths configurados
- [ ] Verificar `package.json` scripts e dependências

### 1.2 Design Tokens do Stitch
Extrair de todos os HTMLs:
- [ ] Paleta de cores completa (primary-fixed: #c9f236, surface: #131313, etc.)
- [ ] Tipografia (Bebas Neue para títulos, Inter para corpo)
- [ ] Espaçamentos (container-margin: 1.5rem, gutter: 1rem)
- [ ] Border radius (xl: 0.75rem, full: 9999px)
- [ ] Alturas de botões (button-height-standard: 3.5rem)

### 1.3 Atualizar CSS Global
- [ ] Revisar `src/styles/app.css`
- [ ] Garantir todas as variáveis do Stitch estão presentes
- [ ] Adicionar utilitários específicos (glass-panel, bg-noise, etc.)

## Fase 2: Componentes UI Base

### 2.1 Layout Components
- [ ] `AppShell` - Container principal com navegação
- [ ] `TopBar` - Header com logo, avatar e notificações
- [ ] `BottomNav` - Navegação inferior (Home, Workout, Chat, Profile)
- [ ] `OfflineBanner` - Indicador de modo offline

### 2.2 Card Components
- [ ] `GlassCard` - Card com efeito glassmorphism
- [ ] `MetricCard` - Card de métricas com valor e label
- [ ] `WorkoutCard` - Card de treino ativo
- [ ] `SessionCard` - Card de sessão histórica
- [ ] `MessagePreview` - Preview de mensagem no chat
- [ ] `StudentCard` - Card de aluno para personal

### 2.3 Form Components
- [ ] `PrimaryButton` - Botão primário com estilo Stitch
- [ ] `SecondaryButton` - Botão secundário
- [ ] `IconButton` - Botão com ícone apenas
- [ ] `TextInput` - Input de texto estilizado
- [ ] `NumberInput` - Input numérico para pesos/reps
- [ ] `Select` - Dropdown estilizado
- [ ] `StatusChip` - Chip de status (ativo, completo, etc.)

### 2.4 Feedback Components
- [ ] `EmptyState` - Estado vazio com ícone e mensagem
- [ ] `LoadingSpinner` - Indicador de carregamento
- [ ] `ProgressRing` - Anel de progresso circular
- [ ] `Timer` - Timer para descanso entre séries

## Fase 3: Dados Mock

### 3.1 Tipos TypeScript
```typescript
// src/types/index.ts
- User (aluno/personal)
- WorkoutPlan
- Exercise
- WorkoutSession
- Assessment
- Message
- Student
```

### 3.2 Dados Mock Detalhados
- [ ] `mocks/student.ts` - Dados do aluno logado
  - Perfil completo
  - Métricas corporais
  - Histórico de treinos
  - Avaliações físicas

- [ ] `mocks/trainer.ts` - Dados do personal
  - Perfil do coach
  - Lista de alunos (8-10 alunos variados)
  - Métricas do dashboard

- [ ] `mocks/plans.ts` - Planos de treino
  - 5 planos diferentes (Hipertrofia, Força, Emagrecimento, etc.)
  - Cada plano com 6-8 exercícios
  - Variedade de grupos musculares

- [ ] `mocks/exercises.ts` - Biblioteca de exercícios
  - 30+ exercícios categorizados
  - Nome, grupo muscular, descrição, imagem
  - Tags (composto, isolado, máquina, livre)

- [ ] `mocks/assessments.ts` - Avaliações físicas
  - 3 avaliações históricas
  - Dados antropométricos completos
  - Cálculos de IMC, % gordura, somatotipo

- [ ] `mocks/messages.ts` - Conversas
  - 3 conversas com diferentes alunos/coaches
  - Histórico de mensagens realista
  - Notificações não lidas

- [ ] `mocks/sessions.ts` - Sessões de treino
  - 10 sessões históricas completas
  - Dados de volume, tempo, exercícios
  - Datas variadas (últimos 30 dias)

## Fase 4: Implementação de Telas (Rotas)

### 4.1 Fluxo de Autenticação
- [ ] `/login` - Login do Aluno
  - Formulário de email
  - Botão "Sou personal trainer"
  - Transição para `/welcome` no primeiro acesso

- [ ] `/t/login` - Login do Personal
  - Formulário específico para coaches
  - Toggle entre aluno/personal

- [ ] `/welcome` - Onboarding do Aluno
  - Tela de boas-vindas pós-primeiro login
  - Animação de entrada
  - CTA para começar

### 4.2 Fluxo do Aluno (Área Logada)

- [ ] `/home` - Dashboard Principal
  - Header com avatar e notificações
  - Sáudação personalizada
  - Card do treino de hoje (ativo)
  - Preview da mensagem do coach
  - Scroll horizontal de sessões recentes
  - BottomNav ativo na aba Home

- [ ] `/workout/$sessionId` - Player de Treino
  - Header com progresso (3/8 exercícios)
  - Anel de progresso circular
  - Imagem/vídeo do exercício atual
  - Nome do exercício e grupo muscular
  - Contador de séries (SET 3)
  - Input de peso (KG) com número grande
  - Input de reps com número grande
  - Botão "CONFIRMAR SÉRIE"
  - Timer de descanso entre séries
  - Controles de navegação (anterior/próximo)
  - Botão de pausar/finalizar

- [ ] `/profile` - Perfil do Aluno
  - Header com avatar grande
  - Nome e objetivo
  - Card de métricas corporais
  - Gráfico de progresso
  - Lista de avaliações físicas
  - Botão de editar perfil
  - BottomNav ativo na aba Profile

- [ ] `/chat/$conversationId` - Chat
  - Header com avatar do coach
  - Lista de mensagens (estilo WhatsApp)
  - Input de mensagem na parte inferior
  - Indicador de "digitando..."
  - Timestamp nas mensagens
  - BottomNav ativo na aba Chat

### 4.3 Fluxo do Personal Trainer (Área Logada)

- [ ] `/t/dashboard` - Dashboard do Coach
  - Header com logo e notificações
  - Métricas em cards (alunos ativos, sessões hoje, etc.)
  - Gráfico de atividade semanal
  - Lista de atividades recentes
  - Quick actions (novo aluno, avaliação, mensagem)

- [ ] `/t/students` - Lista de Alunos
  - Header com título e botão de adicionar
  - Filtros por status (ativo, inativo, todos)
  - Search bar
  - Lista de cards de alunos
  - Cada card: avatar, nome, último treino, status
  - Pull-to-refresh

- [ ] `/t/students/$studentId` - Detalhe do Aluno
  - Header com avatar grande
  - Nome e informações básicas
  - Tabs: Visão Geral | Treinos | Avaliações | Chat
  - Tab Visão Geral: métricas, gráfico, últimos treinos
  - Tab Treinos: lista de planos atribuídos
  - Tab Avaliações: histórico de avaliações
  - Tab Chat: conversa com o aluno
  - Botões de ação: editar, novo plano, nova avaliação

- [ ] `/t/assessments/new` - Nova Avaliação Física
  - Formulário em múltiplas seções
  - Seção 1: Dados básicos (peso, altura, idade, sexo)
  - Seção 2: Dobras cutâneas (tríceps, subescapular, etc.)
  - Seção 3: Perimetrias (braço, cintura, quadril, etc.)
  - Preview em tempo real dos cálculos (IMC, % gordura, somatotipo)
  - Gráfico de composição corporal
  - Botões: calcular, salvar, cancelar

- [ ] `/t/plans/$planId` - Builder de Planos
  - Header com nome do plano (editável)
  - Sidebar com biblioteca de exercícios
  - Área principal com dias da semana (tabs)
  - Cada dia: lista de exercícios adicionados
  - Drag & drop para reordenar
  - Configuração por exercício: séries, reps, peso, descanso, RPE
  - Preview do plano
  - Botões: salvar, duplicar, excluir

- [ ] `/t/exercises` - Biblioteca de Exercícios
  - Header com título e busca
  - Filtros por grupo muscular, equipamento, dificuldade
  - Grid de cards com imagem, nome, grupo muscular
  - Modal com detalhes do exercício
  - Vídeo demonstrativo (placeholder)
  - Instruções passo a passo

- [ ] `/t/chat` e `/t/chat/$conversationId` - Chat do Coach
  - Lista de conversas (similar ao WhatsApp Web)
  - Preview última mensagem, timestamp, não lidas
  - Tela de chat individual com cada aluno
  - Mesma interface do chat do aluno
  - Toggle entre conversas

## Fase 5: Recursos Avançados

### 5.1 Estado Global (Zustand)
- [ ] Store de autenticação (user, role, isAuthenticated)
- [ ] Store de dados do aluno (perfil, treinos, sessões)
- [ ] Store de dados do coach (alunos, planos, avaliações)
- [ ] Store de UI (theme, notifications, loading states)
- [ ] Store de workout player (sessão atual, exercício, timer)

### 5.2 Hooks Customizados
- [ ] `useAuth` - Autenticação e autorização
- [ ] `useWorkoutSession` - Gerenciar sessão de treino
- [ ] `useAssessmentCalculations` - Cálculos de avaliação física
- [ ] `useChat` - Enviar/receber mensagens
- [ ] `useOffline` - Detectar e lidar com offline
- [ ] `useLocalStorage` - Persistir dados no localStorage

### 5.3 Utils e Helpers
- [ ] `dateUtils.ts` - Formatação de datas, cálculos de tempo
- [ ] `calculationUtils.ts` - IMC, % gordura, somatotipo
- [ ] `formatUtils.ts` - Formatadores de número, peso, medidas
- [ ] `validationUtils.ts` - Validações de formulários

## Fase 6: Testes e Validação

### 6.1 Testes de Navegação
- [ ] Todas as rotas acessíveis
- [ ] Redirecionamentos corretos
- [ ] Parâmetros de URL funcionando
- [ ] BottomNav ativo nas abas corretas

### 6.2 Testes de Integração Visual
- [ ] Comparar cada tela com HTML original do Stitch
- [ ] Cores idênticas
- [ ] Tipografia consistente
- [ ] Espaçamentos corretos
- [ ] Animações suaves

### 6.3 Testes de Funcionalidade
- [ ] Login simulado funciona
- [ ] Dados mock carregam corretamente
- [ ] Cálculos de avaliação física precisos
- [ ] Timer de treino funciona
- [ ] Chat simula envio/recebimento

### 6.4 Testes de Responsividade
- [ ] Mobile (320px - 428px) - perfeito
- [ ] Tablet (768px - 1024px) - adaptável
- [ ] Desktop (1200px+) - utilizável

### 6.5 Testes de Performance
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s
- [ ] Bundle size < 500KB (gzipped)
- [ ] Animações a 60fps

## Fase 7: Build e Deploy

### 7.1 Build de Produção
- [ ] Executar `npm run build`
- [ ] Verificar ausência de erros
- [ ] Validar arquivos gerados em `/dist`
- [ ] Testar build local com `npm run preview`

### 7.2 Otimizações
- [ ] Code splitting por rota
- [ ] Lazy loading de componentes pesados
- [ ] Otimização de imagens
- [ ] Minificação de CSS e JS

### 7.3 Checklist Final
- [ ] Nenhum console.error
- [ ] Nenhum warning crítico
- [ ] Todas as imagens carregando
- [ ] Navegação fluida entre todas as telas
- [ ] App funciona offline (dados mock)

## Anexos

### A. Lista de Arquivos HTML do Stitch

1. `login_do_aluno/code.html` - Login do aluno
2. `boas_vindas_do_aluno/code.html` - Onboarding
3. `dashboard_do_aluno/code.html` - Home do aluno
4. `perfil_do_aluno/code.html` - Perfil do aluno
5. `player_de_treino/code.html` - Player de treino
6. `nova_avalia_o_f_sica/code.html` - Form de avaliação
7. `login_do_aluno_dark_mode/code.html` - Login dark mode
8. `dashboard_do_aluno_dark_mode/code.html` - Home dark
9. `player_de_treino_dark_mode_1/code.html` - Player dark v1
10. `player_de_treino_dark_mode_2/code.html` - Player dark v2
11. `boas_vindas_do_aluno_dark_mode/code.html` - Welcome dark
12. `dashboard_do_personal/code.html` - Dashboard coach
13. `dashboard_do_personal_animated/code.html` - Dashboard animado
14. `lista_de_alunos/code.html` - Lista de alunos
15. `detalhe_do_aluno_coach/code.html` - Detalhe do aluno
16. `builder_de_plano_de_treino/code.html` - Builder de planos
17. `builder_de_treino_com_imagens_reais/code.html` - Builder com imagens
18. `mensagens_do_personal/code.html` - Chat do coach
19. `perfil_do_aluno_animated/code.html` - Perfil animado
20. `boas_vindas_do_aluno_animated/code.html` - Welcome animado
21. `login_do_aluno_animated/code.html` - Login animado

### B. Estrutura de Cores do Stitch

```css
/* Cores Principais */
--primary-fixed: #c9f236;        /* Lime - ações primárias */
--primary-fixed-dim: #aed50d;    /* Lime escuro - hover */
--surface: #131313;              /* Fundo principal */
--surface-dim: #131313;          /* Fundo secundário */
--pure-black: #000000;           /* Preto puro */

/* Cores de Texto */
--on-surface: #e5e2e1;           /* Texto principal */
--on-surface-variant: #c5c9ae;   /* Texto secundário */
--text-muted: #888888;           /* Texto desabilitado */
--primary: #ffffef;              /* Texto em fundo escuro */

/* Cores de Superfície */
--surface-container: #201f1f;     /* Cards/containers */
--surface-container-low: #1c1b1b;
--surface-container-high: #2a2a2a;
--surface-container-highest: #353534;
--surface-variant: #353534;

/* Cores de Estado */
--secondary: #c8c6c5;              /* Elementos secundários */
--secondary-fixed: #e5e2e1;
--secondary-fixed-dim: #c8c6c5;
--error: #ffb4ab;                /* Erros */
--status-warning: #FFB800;       /* Avisos */

/* Bordas */
--border-subtle: #333333;
--outline: #8f937b;
--outline-variant: #444934;
```

### C. Tipografia

```css
/* Font Families */
--font-display: 'Bebas Neue', sans-serif;      /* Títulos grandes */
--font-body: 'Inter', sans-serif;               /* Texto corrido */
--font-icons: 'Material Symbols Outlined';    /* Ícones */

/* Tamanhos - Display */
--display-giant: 120px / 110px / -0.02em / 700;  /* Timer grande */
--display-lg: 64px / 64px / 0 / 700;             /* Títulos seção */

/* Tamanhos - Headlines */
--headline-lg: 32px / 36px / 0.05em / 700;       /* Subtítulos */
--headline-md: 24px / 28px / 0.05em / 600;       /* Cards títulos */

/* Tamanhos - Body */
--body-lg: 18px / 28px / 0 / 400;                /* Parágrafos */
--body-md: 16px / 24px / 0 / 400;                /* Texto padrão */

/* Tamanhos - Labels */
--label-md: 14px / 20px / 0.01em / 500;          /* Botoes, tags */
--label-sm: 12px / 16px / 0.02em / 500;          /* Metadados */
```

### D. Animações

```css
/* Fade In Suave */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Pulse para indicadores */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Hover transitions */
.transition-colors {
  transition: color 0.2s, background-color 0.2s, border-color 0.2s;
}
.transition-transform {
  transition: transform 0.2s;
}

/* Active scale */
.active\:scale-95:active {
  transform: scale(0.95);
}
```

### E. Estimativas de Tempo

| Fase | Tarefa | Estimativa |
|------|--------|------------|
| 1 | Infraestrutura e Configuração | 2h |
| 2 | Componentes UI Base | 8h |
| 3 | Dados Mock | 4h |
| 4 | Implementação de Telas | 16h |
| 5 | Estado Global e Hooks | 4h |
| 6 | Testes e Validação | 4h |
| 7 | Build e Deploy | 2h |
| **Total** | | **40 horas** |

---

## Checklist de Implementação

### Semana 1
- [ ] Fase 1: Infraestrutura
- [ ] Fase 2: Componentes UI (50%)
- [ ] Fase 3: Dados Mock

### Semana 2  
- [ ] Fase 2: Componentes UI (100%)
- [ ] Fase 4: Telas do Aluno (100%)
- [ ] Fase 4: Telas do Personal (50%)

### Semana 3
- [ ] Fase 4: Telas do Personal (100%)
- [ ] Fase 5: Estado e Hooks
- [ ] Fase 6: Testes
- [ ] Fase 7: Build

---

## Notas Importantes

1. **Prioridade**: Funcionalidade > Pixel Perfect > Animações
2. **Mobile First**: Todas as telas otimizadas para 375px-428px
3. **Acessibilidade**: Contraste mínimo 4.5:1, foco visível
4. **Performance**: Lazy loading de imagens, code splitting
5. **Offline**: Dados mock disponíveis sem internet
6. **Testabilidade**: Componentes desacoplados, fácil mockar

## Próximos Passos Imediatos

1. Criar todos os componentes UI base
2. Configurar dados mock completos
3. Implementar rotas principais
4. Testar navegação fluxo aluno
5. Testar navegação fluxo personal
6. Build e validação final
