import { useState } from 'react'
import { useGame } from './game/useGame'
import TitleScreen from './components/TitleScreen'
import Hud from './components/Hud'
import Board from './components/Board'
import Modals from './components/Modals'
import { LoanBook, EventLog } from './components/Drawers'

export default function App() {
  const [state, dispatch] = useGame()
  const [drawer, setDrawer] = useState<'loans' | 'log' | null>(null)

  if (state.screen === 'title' || !state.company) return <TitleScreen dispatch={dispatch} />

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col gap-2 p-2 sm:py-4">
      <Hud state={state} onLoans={() => setDrawer('loans')} onLog={() => setDrawer('log')} />
      <Board state={state} dispatch={dispatch} />
      <button
        onClick={() => setDrawer('log')}
        className="truncate rounded-xl bg-white/80 px-3 py-2 text-left text-sm shadow"
      >
        {state.log[0]}
      </button>
      <Modals state={state} dispatch={dispatch} />
      {drawer === 'loans' && <LoanBook state={state} onClose={() => setDrawer(null)} />}
      {drawer === 'log' && <EventLog state={state} onClose={() => setDrawer(null)} />}
    </div>
  )
}
