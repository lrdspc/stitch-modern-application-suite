# Plano de Implementacao - Finalizar TrainFlow a partir do frontend do Stitch

## Summary

- Objetivo: transformar o material atual do Google Stitch em um aplicativo completo do TrainFlow, preservando os arquivos de frontend existentes como base visual principal e convertendo-os para um app React + Vite funcional.
- Escopo assumido: app completo, incluindo autenticacao, rotas, integracao com Supabase, calculos da avaliacao fisica, experiencia offline-first, PWA, chat realtime e builder de treino.
- Regra principal de UI: os arquivos `code.html` existentes permanecem como fonte canonica de layout, copy, hierarquia visual, estados e microinteracoes. Ajustes visuais so entram quando forem necessarios para acessibilidade, responsividade, composicao em React, navegacao real ou aderencia as melhores praticas.

## Current State Analysis

### O que existe hoje

- Existe um documento mestre de produto em `/workspace/trainflow_especifica_o_mestre_do_produto_1.md` com stack recomendada, regras de negocio, schema SQL, fluxos, rotas e checklist de qualidade.
- Existe um design system consolidado em `/workspace/high_performance_athletic/DESIGN.md` com tokens de cor, tipografia, espacamento, formas e componentes.
- Existem 21 telas HTML estaticas exportadas pelo Stitch, cada uma com Tailwind inline, fontes, imagens e tokens repetidos.
- Nao existe `package.json`, `src/`, configuracao de build, app React, roteamento, Supabase client, service worker, manifest, banco, migrations ou testes automatizados.
- Nao foi encontrado arquivo ou link de Figma no workspace; portanto, o uso da skill de Figma fica limitado ao processo, sem consumo real de node/link nesta etapa.

### Telas atuais realmente disponiveis

- Entrada e onboarding do aluno:
  - `/workspace/login_do_aluno/code.html`
  - `/workspace/boas_vindas_do_aluno/code.html`
  - variacoes: `/workspace/login_do_aluno_animated/code.html`, `/workspace/login_do_aluno_dark_mode/code.html`, `/workspace/boas_vindas_do_aluno_animated/code.html`, `/workspace/boas_vindas_do_aluno_dark_mode/code.html`
- Area do aluno:
  - `/workspace/dashboard_do_aluno/code.html`
  - `/workspace/perfil_do_aluno/code.html`
  - `/workspace/player_de_treino/code.html`
  - variacoes: `/workspace/dashboard_do_aluno_dark_mode/code.html`, `/workspace/perfil_do_aluno_animated/code.html`, `/workspace/player_de_treino_dark_mode_1/code.html`, `/workspace/player_de_treino_dark_mode_2/code.html`
- Area do personal:
  - `/workspace/dashboard_do_personal/code.html`
  - `/workspace/lista_de_alunos/code.html`
  - `/workspace/detalhe_do_aluno_coach/code.html`
  - `/workspace/nova_avalia_o_f_sica/code.html`
  - `/workspace/builder_de_plano_de_treino/code.html`
  - `/workspace/mensagens_do_personal/code.html`
  - variacoes: `/workspace/dashboard_do_personal_animated/code.html`, `/workspace/builder_de_treino_com_imagens_reais/code.html`

### Gaps reais entre o Stitch e o produto final

- O Stitch cobre as principais superficies visuais, mas nao cobre uma aplicacao navegavel.
- Algumas rotas da especificacao nao possuem tela dedicada no export atual:
  - `/t/login`
  - `/t/exercises`
  - `/t/chat` como lista de conversas
  - `/chat/[conversationId]` do aluno com casca final separada
  - `/offline`
- O HTML atual repete tokens e estilos em cada tela, usa scripts inline e nao tem componentes reutilizaveis.
- O formulario de avaliacao possui apenas logica visual simplificada; os calculos reais da especificacao ainda nao existem.
- O player de treino atual ainda nao implementa preload, persistencia offline, timer real, overlay de descanso, audio, vibracao, recovery de sessao e sincronizacao.
- Nao existe backend funcional para os fluxos centrais:
  - login magic link do aluno
  - criacao de conta de aluno pelo personal
  - convites
  - CRUD de alunos, planos, exercicios, avaliacoes e sessoes
  - realtime de mensagens

## Proposed Changes

### 1. Bootstrap do app React/Vite

**Arquivos a criar**

- `/workspace/package.json`
- `/workspace/index.html`
- `/workspace/vite.config.ts`
- `/workspace/tsconfig.json`
- `/workspace/tsconfig.app.json`
- `/workspace/tsconfig.node.json`
- `/workspace/eslint.config.js`
- `/workspace/.env.example`
- `/workspace/src/main.tsx`
- `/workspace/src/app/router.tsx`
- `/workspace/src/app/providers.tsx`
- `/workspace/src/styles/app.css`

**O que fazer**

- Inicializar um SPA em React + TypeScript + Vite.
- Configurar TanStack Router como roteador principal.
- Configurar Tailwind CSS v4 e tokens globais derivados de `/workspace/high_performance_athletic/DESIGN.md`.
- Preparar base para PWA, Motion, Zustand, idb, Supabase e shadcn/ui.

**Por que**

- Hoje nao existe nenhuma base executavel; sem isso nao ha como incorporar as telas do Stitch ao produto.

**Como**

- Extrair do `DESIGN.md` as variaveis globais de cor, radius, spacing e tipografia para `src/styles/app.css`.
- Centralizar a importacao de fontes e normalizar as regras de layout para mobile-first.
- Evitar copiar o Tailwind inline tela por tela; a refatoracao sera visualmente fiel, mas tecnicamente consolidada.

### 2. Camada de design system e adaptacao do Stitch

**Arquivos a criar**

- `/workspace/src/lib/design/tokens.ts`
- `/workspace/src/lib/design/stitch-screens.ts`
- `/workspace/src/components/ui/app-shell.tsx`
- `/workspace/src/components/ui/top-bar.tsx`
- `/workspace/src/components/ui/bottom-nav.tsx`
- `/workspace/src/components/ui/glass-card.tsx`
- `/workspace/src/components/ui/metric-card.tsx`
- `/workspace/src/components/ui/status-chip.tsx`
- `/workspace/src/components/ui/primary-button.tsx`
- `/workspace/src/components/ui/empty-state.tsx`
- `/workspace/src/components/ui/offline-banner.tsx`

**Arquivos-base de referencia visual**

- `/workspace/login_do_aluno/code.html`
- `/workspace/boas_vindas_do_aluno/code.html`
- `/workspace/dashboard_do_aluno/code.html`
- `/workspace/dashboard_do_personal/code.html`
- `/workspace/lista_de_alunos/code.html`
- `/workspace/player_de_treino/code.html`
- `/workspace/perfil_do_aluno/code.html`
- `/workspace/detalhe_do_aluno_coach/code.html`
- `/workspace/nova_avalia_o_f_sica/code.html`
- `/workspace/builder_de_plano_de_treino/code.html`
- `/workspace/mensagens_do_personal/code.html`

**O que fazer**

- Converter os padroes recorrentes do Stitch em componentes React reutilizaveis.
- Preservar a linguagem visual atual: fundo escuro, contraste alto, lime eletrico, Bebas Neue para destaque e Inter no corpo.
- Usar as versoes `animated` e `dark_mode` apenas como fonte de microinteracoes e variacoes de estado, nao como rotas duplicadas.

**Por que**

- O usuario pediu para usar exatamente os arquivos do frontend; a forma segura de fazer isso e trata-los como referencia absoluta de composicao, nao como paginas finais em HTML avulso.

**Como**

- Para cada tela, mapear secoes e blocos repetidos em componentes.
- Manter a hierarquia visual do Stitch e alinhar acessibilidade:
  - contraste consistente
  - labels reais em inputs
  - botoes com semantica correta
  - navegacao por teclado
  - alvos de toque minimos

### 3. Rotas do aluno

**Arquivos a criar**

- `/workspace/src/routes/login.tsx`
- `/workspace/src/routes/welcome.tsx`
- `/workspace/src/routes/home.tsx`
- `/workspace/src/routes/profile.tsx`
- `/workspace/src/routes/chat.$conversationId.tsx`
- `/workspace/src/routes/workout.$sessionId.tsx`

**Arquivos-fonte do Stitch**

- `/workspace/login_do_aluno/code.html`
- `/workspace/boas_vindas_do_aluno/code.html`
- `/workspace/dashboard_do_aluno/code.html`
- `/workspace/perfil_do_aluno/code.html`
- `/workspace/player_de_treino/code.html`
- `/workspace/mensagens_do_personal/code.html`

**O que fazer**

- Criar a navegacao funcional do lado do aluno.
- Implementar `login`, `welcome`, `home`, `profile`, `chat/:conversationId` e `workout/:sessionId`.
- Reaproveitar o layout do chat ja existente, invertendo estados enviados/recebidos conforme o perfil autenticado.

**Por que**

- Essas telas ja existem visualmente; falta conecta-las a estado, navegacao, autenticacao e dados reais.

**Como**

- `login`: usar `login_do_aluno/code.html` como base exata.
- `welcome`: usar `boas_vindas_do_aluno/code.html` e conectar `TrainingOrientation`.
- `home`: usar `dashboard_do_aluno/code.html`.
- `profile`: usar `perfil_do_aluno/code.html`, exibindo metricas interpretadas e historico.
- `chat`: adaptar `mensagens_do_personal/code.html` para conversa funcional do aluno.
- `workout`: usar `player_de_treino/code.html` como base principal e buscar overlays/estados nas variantes `player_de_treino_dark_mode_1` e `player_de_treino_dark_mode_2`.

### 4. Rotas do personal trainer

**Arquivos a criar**

- `/workspace/src/routes/t/login.tsx`
- `/workspace/src/routes/t/dashboard.tsx`
- `/workspace/src/routes/t/students.tsx`
- `/workspace/src/routes/t/students.$studentId.tsx`
- `/workspace/src/routes/t/assessments/new.tsx`
- `/workspace/src/routes/t/plans.$planId.tsx`
- `/workspace/src/routes/t/exercises.tsx`
- `/workspace/src/routes/t/chat/index.tsx`
- `/workspace/src/routes/t/chat.$conversationId.tsx`

**Arquivos-fonte do Stitch**

- `/workspace/dashboard_do_personal/code.html`
- `/workspace/lista_de_alunos/code.html`
- `/workspace/detalhe_do_aluno_coach/code.html`
- `/workspace/nova_avalia_o_f_sica/code.html`
- `/workspace/builder_de_plano_de_treino/code.html`
- `/workspace/builder_de_treino_com_imagens_reais/code.html`
- `/workspace/mensagens_do_personal/code.html`

**O que fazer**

- Implementar a area do personal trainer.
- Criar uma tela minima para `/t/login`, porque ela nao existe no Stitch.
- Criar `/t/exercises` e a lista de conversas `/t/chat` reutilizando a mesma linguagem visual, pois essas telas nao vieram no export.

**Por que**

- O produto final exige as rotas do personal; o Stitch cobre a maior parte dos blocos, mas nao todas as superficies.

**Como**

- `t/dashboard`: usar `dashboard_do_personal/code.html`.
- `t/students`: usar `lista_de_alunos/code.html`.
- `t/students/:studentId`: usar `detalhe_do_aluno_coach/code.html`.
- `t/assessments/new`: usar `nova_avalia_o_f_sica/code.html`, substituindo o calculo visual fake pela regra real.
- `t/plans/:planId`: usar `builder_de_plano_de_treino/code.html` e aproveitar `builder_de_treino_com_imagens_reais/code.html` para thumbnails reais.
- `t/chat/:conversationId`: usar `mensagens_do_personal/code.html`.
- `t/chat`: criar lista de conversas usando o mesmo shell do dashboard e cards derivados da tela de mensagens.
- `t/exercises`: criar biblioteca com a mesma linguagem visual do builder e da lista de alunos.

### 5. Autenticacao, protecao de rotas e Supabase

**Arquivos a criar**

- `/workspace/src/lib/supabase/client.ts`
- `/workspace/src/lib/supabase/server.ts`
- `/workspace/src/lib/auth/session.ts`
- `/workspace/src/lib/auth/guards.ts`
- `/workspace/src/lib/auth/use-auth.ts`
- `/workspace/src/hooks/use-role-redirect.ts`
- `/workspace/src/routes/__root.tsx`

**Arquivos a criar no backend local do projeto**

- `/workspace/supabase/migrations/0001_initial_schema.sql`
- `/workspace/supabase/migrations/0002_rls.sql`
- `/workspace/supabase/migrations/0003_jwt_hook.sql`

**O que fazer**

- Implementar autenticacao com Supabase para aluno e personal.
- Aplicar separacao de experiencia por papel (`trainer` e `student`).
- Criar schema, RLS e hook de JWT conforme o documento mestre.

**Por que**

- Os fluxos principais dependem do papel do usuario e da criacao controlada de conta do aluno.

**Como**

- Seguir o schema descrito em `/workspace/trainflow_especifica_o_mestre_do_produto_1.md`.
- O personal cria ou convida o aluno; o aluno nao abre conta diretamente.
- O front deve ler papel e redirecionar para grupo de rotas correto.

### 6. Logica de avaliacao fisica e onboarding do aluno

**Arquivos a criar**

- `/workspace/src/features/assessment/types.ts`
- `/workspace/src/features/assessment/calculations.ts`
- `/workspace/src/features/assessment/orientation.ts`
- `/workspace/src/features/assessment/form-schema.ts`
- `/workspace/src/features/assessment/use-assessment-preview.ts`
- `/workspace/src/features/assessment/components/*.tsx`
- `/workspace/src/api/auth/new-student.ts`

**Arquivo-base do Stitch**

- `/workspace/nova_avalia_o_f_sica/code.html`

**O que fazer**

- Substituir a logica visual simplificada do formulario por calculos reais:
  - IMC
  - densidade corporal
  - percentual de gordura
  - massa magra/massa gorda
  - RCQ
  - somatotipo
  - `TrainingOrientation`
- Implementar o fluxo `POST /api/auth/new-student`.

**Por que**

- Esse e o fluxo central de negocio do TrainFlow e hoje ainda nao existe.

**Como**

- Seguir as formulas e estruturas da secao 6 do documento mestre.
- Exibir preview em tempo real no formulario.
- Salvar nova avaliacao para aluno existente sem sobrescrever historico.
- Enviar convite por magic link quando necessario.

### 7. Treinos, builder, biblioteca de exercicios e sessoes

**Arquivos a criar**

- `/workspace/src/features/plans/types.ts`
- `/workspace/src/features/plans/store.ts`
- `/workspace/src/features/plans/api.ts`
- `/workspace/src/features/plans/components/*.tsx`
- `/workspace/src/features/exercises/api.ts`
- `/workspace/src/features/exercises/components/*.tsx`
- `/workspace/src/features/workout/player-store.ts`
- `/workspace/src/features/workout/use-workout-session.ts`
- `/workspace/src/features/workout/components/*.tsx`

**Arquivos-base do Stitch**

- `/workspace/builder_de_plano_de_treino/code.html`
- `/workspace/builder_de_treino_com_imagens_reais/code.html`
- `/workspace/player_de_treino/code.html`
- `/workspace/player_de_treino_dark_mode_1/code.html`
- `/workspace/player_de_treino_dark_mode_2/code.html`

**O que fazer**

- Implementar builder de treino com autosave, reordenacao, publicacao e selecao de exercicios.
- Implementar player de treino com progresso, logger de serie, persistencia local e fluxo de sessao.
- Criar biblioteca de exercicios do personal, ausente no Stitch.

**Por que**

- O produto depende do ciclo completo: montar plano, publicar, executar treino e registrar series.

**Como**

- Usar o Stitch como molde de composicao.
- Conectar builder aos dados de `training_plans`, `plan_days` e `day_exercises`.
- No player:
  - gravar localmente antes da tentativa de sync
  - fazer preload do proximo exercicio
  - implementar timer de descanso real
  - acionar audio e vibracao com feature-detect
  - suportar retomada de sessao

### 8. Chat realtime, notificacoes e presenca

**Arquivos a criar**

- `/workspace/src/features/chat/types.ts`
- `/workspace/src/features/chat/api.ts`
- `/workspace/src/features/chat/use-chat.ts`
- `/workspace/src/features/chat/use-conversations.ts`
- `/workspace/src/features/chat/components/*.tsx`
- `/workspace/src/api/push/subscribe.ts`
- `/workspace/src/api/push/send.ts`
- `/workspace/src/lib/push/client.ts`

**Arquivo-base do Stitch**

- `/workspace/mensagens_do_personal/code.html`

**O que fazer**

- Implementar lista de conversas, conversa ativa, envio/recebimento em tempo real e estados pendentes offline.
- Adicionar subscricao de push e disparos para novos eventos.

**Por que**

- O chat e um pilar do produto para a relacao treinador-aluno.

**Como**

- Usar Supabase Realtime para `messages`.
- Garantir unsubscribe no unmount.
- Marcar mensagens locais como pendentes quando offline.
- Evitar push quando a conversa estiver aberta usando presenca.

### 9. Offline-first e PWA

**Arquivos a criar**

- `/workspace/public/manifest.webmanifest`
- `/workspace/public/icons/icon-192.png`
- `/workspace/public/icons/icon-512.png`
- `/workspace/public/icons/icon-512-maskable.png`
- `/workspace/src/lib/offline/db.ts`
- `/workspace/src/lib/offline/sync.ts`
- `/workspace/src/lib/offline/types.ts`
- `/workspace/src/lib/offline/use-offline-status.ts`
- `/workspace/src/routes/offline.tsx`
- `/workspace/src/pwa/register-sw.ts`

**O que fazer**

- Entregar instalacao PWA, cache, fallback offline, outbox e sincronizacao.
- Exibir banner offline nas telas do aluno e fluxos de recuperacao.

**Por que**

- Offline nao e opcional segundo o documento mestre.

**Como**

- Usar `idb` para stores `outbox` e `sessions-cache`.
- Implementar `syncOutbox()` idempotente.
- Aplicar cache coerente para shell, assets estaticos, GIFs, audio e GETs do Supabase.
- Criar rota `/offline`.

### 10. Dados mock, seed e estrategia de migracao para dados reais

**Arquivos a criar**

- `/workspace/src/mocks/student.ts`
- `/workspace/src/mocks/trainer.ts`
- `/workspace/src/mocks/plans.ts`
- `/workspace/src/mocks/messages.ts`
- `/workspace/src/mocks/assessments.ts`

**O que fazer**

- Usar mocks controlados nas telas durante a integracao incremental.
- Remover acoplamento a dados fake ao conectar cada modulo ao Supabase.

**Por que**

- As telas do Stitch sao estaticas; dados intermediarios aceleram o encaixe fiel da UI sem bloquear a implementacao do backend.

**Como**

- Padronizar factories e tipos.
- Substituir por queries reais modulo a modulo.

## Assumptions & Decisions

- O projeto sera implementado como **React + Vite SPA**, alinhado a recomendacao principal do documento mestre.
- Os arquivos `code.html` do Stitch **nao serao tratados como produto final**, e sim como **fonte absoluta de UI** para extracao de layout, tokens, conteudo visual e estados.
- O visual principal sera preservado; ajustes so entram para:
  - remover codigo inline repetido
  - melhorar acessibilidade
  - adaptar a roteamento e componentes
  - cumprir boas praticas React/Vercel
- As telas faltantes no Stitch (`/t/login`, `/t/exercises`, `/t/chat`, `/offline`) serao criadas no mesmo design system derivado dos arquivos existentes e do `DESIGN.md`.
- As variantes `animated` e `dark_mode` serao reaproveitadas como referencia de interacao e estados especiais, nao como duplicatas de rotas.
- Como nao existe link/node de Figma no workspace, a implementacao sera guiada pelos HTMLs do Stitch e pelos documentos locais.
- O projeto sera estruturado para suportar implementacao incremental, mas o alvo funcional do plano permanece o app completo.

## Verification steps

### Verificacao tecnica

- Instalar dependencias e validar build do Vite.
- Validar tipagem TypeScript sem erros.
- Executar lint nas novas rotas, hooks, componentes e libs.
- Validar a navegacao completa entre rotas de aluno e personal.
- Confirmar autenticacao por papel e redirecionamento correto.

### Verificacao funcional

- Login do aluno envia magic link e entra no fluxo correto.
- Primeira entrada do aluno cai em `/welcome`.
- Formulario de avaliacao calcula preview real e persiste dados.
- Convite de novo aluno funciona.
- Builder salva dias e exercicios.
- Player registra series, retoma sessao e conclui treino.
- Chat envia/recebe mensagens em tempo real.
- Banner offline e sincronizacao funcionam.

### Verificacao de aderencia visual

- Comparar cada rota React com sua tela Stitch de origem.
- Confirmar preservacao de:
  - hierarquia tipografica
  - composicao dos cards
  - contraste e destaque lime
  - estrutura de navegacao
  - microinteracoes principais

### Ordem de execucao recomendada

1. Bootstrap do app e design system compartilhado.
2. Rotas base do aluno e do personal com dados mockados.
3. Supabase, auth, schema e RLS.
4. Avaliacao fisica e onboarding de aluno.
5. Builder, biblioteca e player de treino.
6. Chat realtime.
7. Offline-first, PWA e push.
8. Lint, testes dirigidos e ajuste fino visual.
