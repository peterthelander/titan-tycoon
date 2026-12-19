import { useReducer } from 'react'
import { initialState, reducer } from './reducer'

export function useGame() {
  return useReducer(reducer, initialState)
}
