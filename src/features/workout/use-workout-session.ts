import { useEffect, useState } from 'react'
import { pushOutbox } from '@/lib/offline/db'
import { useWorkoutStore } from './player-store'

export function useWorkoutSession() {
  const completedSets = useWorkoutStore((state) => state.completedSets)
  const completeSet = useWorkoutStore((state) => state.completeSet)
  const [restSeconds, setRestSeconds] = useState(0)

  useEffect(() => {
    if (!restSeconds) return
    const timer = window.setInterval(() => setRestSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [restSeconds])

  const confirmSet = (exerciseId: string, repsDone: number, weightKg: number) => {
    completeSet()
    pushOutbox({
      type: 'UPSERT_SET',
      payload: { sessionId: 'local-session', exerciseId, repsDone, weightKg, recordedAt: new Date().toISOString() },
    })
    setRestSeconds(90)
  }

  return {
    completedSets,
    restSeconds,
    confirmSet,
    skipRest: () => setRestSeconds(0),
  }
}
