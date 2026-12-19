import { fmtM } from '../game/format'
import type { GameState } from '../game/types'
import { Sheet } from './Modals'

function Close({ onClose }: { onClose: () => void }) {
  return (
    <button onClick={onClose} className="mt-3 w-full rounded-2xl bg-slate-100 px-4 py-3 font-black">Close</button>
  )
}

export function LoanBook({ state, onClose }: { state: GameState; onClose: () => void }) {
  return (
    <Sheet>
      <h2 className="mb-2 text-xl font-black">📖 Loan Book</h2>
      {state.loans.length === 0 && <p className="text-sm text-slate-500">No active loans. Debt-free!</p>}
      <div className="flex flex-col gap-2">
        {state.loans.map((l) => (
          <div key={l.card.id} className="rounded-2xl bg-amber-50 p-3 text-sm">
            <div className="font-black">{l.card.headline}</div>
            <div>
              {fmtM(l.principal)} owed · {(l.card.ratePerLap * 100).toFixed(1)}%/lap ({fmtM(l.principal * l.card.ratePerLap)})
            </div>
            {l.lapsLeft !== null && <div className="font-bold text-rose-600">Due in {l.lapsLeft} laps</div>}
          </div>
        ))}
      </div>
      <Close onClose={onClose} />
    </Sheet>
  )
}

export function EventLog({ state, onClose }: { state: GameState; onClose: () => void }) {
  return (
    <Sheet>
      <h2 className="mb-2 text-xl font-black">📰 Event Log</h2>
      <ul className="flex flex-col gap-1 text-sm">
        {state.log.map((m, i) => (
          <li key={i} className={`rounded-xl px-3 py-1.5 ${i === 0 ? 'bg-violet-100 font-bold' : 'bg-slate-50'}`}>{m}</li>
        ))}
      </ul>
      <Close onClose={onClose} />
    </Sheet>
  )
}
