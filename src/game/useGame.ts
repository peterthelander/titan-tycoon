import { useEffect, useReducer } from 'react'
import { initialState, reducer } from './reducer'

export const TIMING = { roll: 1000, step: 300, land: 600 }

// Drives the roll → move → land sequence with timers; the reducer itself stays pure.
export function useGame() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { phase, position } = state

  useEffect(() => {
    if (phase === 'idle') return
    const next = {
      rolling: [TIMING.roll, 'BEGIN_MOVE'],
      moving: [TIMING.step, 'STEP'],
      landing: [TIMING.land, 'LAND'],
    } as const
    const [ms, type] = next[phase]
    const id = setTimeout(() => dispatch({ type }), ms)
    return () => clearTimeout(id)
  }, [phase, position, dispatch])

  return [state, dispatch] as const
}
