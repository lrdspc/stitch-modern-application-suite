export type OutboxEvent =
  | { type: 'START_SESSION'; payload: { sessionId: string; startedAt: string } }
  | { type: 'UPSERT_SET'; payload: { sessionId: string; exerciseId: string; repsDone: number; weightKg: number; recordedAt: string } }
  | { type: 'END_SESSION'; payload: { sessionId: string; finishedAt: string } }
