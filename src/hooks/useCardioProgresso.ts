import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/auth-context'
import { semanaAtualIntervalo } from '@/lib/vida/date'
import type { Database } from '@/types/database'

type WorkoutLog = Database['public']['Tables']['workout_logs']['Row']

/** Progresso semanal de caminhada/corrida: soma a distância e calcula o ritmo médio dos treinos com distância registrada. */
export function useCardioProgresso() {
  const { user } = useAuth()
  const [logs, setLogs] = useState<WorkoutLog[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    if (!user) {
      setLogs([])
      setLoading(false)
      return
    }
    setLoading(true)
    const { inicio, fim } = semanaAtualIntervalo()
    const { data } = await supabase
      .from('workout_logs')
      .select('*')
      .eq('user_id', user.id)
      .not('distance_km', 'is', null)
      .gte('logged_at', `${inicio}T00:00:00`)
      .lte('logged_at', `${fim}T23:59:59`)
      .order('logged_at', { ascending: true })
    setLogs(data ?? [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    refresh()
  }, [refresh])

  const distanciaTotalKm = logs.reduce((soma, l) => soma + (l.distance_km ?? 0), 0)
  const duracaoTotalMin = logs.reduce((soma, l) => soma + (l.duration_min ?? 0), 0)
  const ritmoMedioMinPorKm = distanciaTotalKm > 0 ? duracaoTotalMin / distanciaTotalKm : null

  return { logs, distanciaTotalKm, duracaoTotalMin, ritmoMedioMinPorKm, loading, refresh }
}
