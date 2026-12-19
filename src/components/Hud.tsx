import { useEffect, useRef, useState } from 'react'
import { fmtM } from '../game/format'
import { lapInterest, leverage, marketCap, totalDebt } from '../game/reducer'
import type { GameState } from '../game/types'

const LEV_STYLE = {
  Safe: 'bg-emerald-100 text-emerald-700',
  Caution: 'bg-amber-100 text-amber-700',
  Danger: 'bg-rose-100 text-rose-700',
}

function Stat({ label, raw, value, sub, color, goodUp = true }: { label: string; raw: number; value: string; sub?: React.ReactNode; color: string; goodUp?: boolean }) {
  const prev = useRef(raw)
  const [delta, setDelta] = useState<{ n: number; id: number } | null>(null)
  useEffect(() => {
    if (Math.round(raw) === Math.round(prev.current)) return
    const id = Date.now()
    setDelta({ n: raw - prev.current, id })
    prev.current = raw
    const t = setTimeout(() => setDelta((d) => (d?.id === id ? null : d)), 1600)
    return () => clearTimeout(t)
  }, [raw])
  const up = (delta?.n ?? 0) > 0
  return (
    <div key={delta?.id ?? 'idle'} className={`relative rounded-2xl p-2 shadow ${color} ${delta ? 'flash' : ''}`}>
      <div className="text-[10px] font-bold uppercase tracking-wide opacity-80">{label}</div>
      <div className="text-lg font-black leading-tight">{value}</div>
      <div className="text-[11px] opacity-90">{sub}</div>
      {delta && (
        <span
          className={`floatup absolute right-2 top-1 rounded-full px-2 text-xs font-black shadow ${
            up === goodUp ? 'bg-white text-emerald-600' : 'bg-white text-rose-600'
          }`}
        >
          {up ? '+' : ''}{fmtM(delta.n)}
        </span>
      )}
    </div>
  )
}

export default function Hud({ state, onLoans, onLog }: { state: GameState; onLoans: () => void; onLog: () => void }) {
  const lev = leverage(state)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <div className="font-black text-violet-700">
          {state.company!.emoji} {state.company!.name} · Year {state.year}
        </div>
        <div className="flex gap-1">
          <button onClick={onLoans} className="rounded-full bg-white px-3 py-1 text-sm font-bold shadow">📖 Loans</button>
          <button onClick={onLog} className="rounded-full bg-white px-3 py-1 text-sm font-bold shadow">📰 Log</button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Cash" raw={state.cash} value={fmtM(state.cash)} color="bg-emerald-400 text-white" />
        <Stat label="Revenue / lap" raw={state.revenue} value={fmtM(state.revenue)} color="bg-sky-400 text-white" />
        <Stat label="Market Cap" raw={marketCap(state)} value={fmtM(marketCap(state))} sub={`Hype ×${state.hype.toFixed(1)}`} color="bg-violet-500 text-white" />
        <Stat
          label="Debt"
          raw={totalDebt(state)}
          goodUp={false}
          value={fmtM(totalDebt(state))}
          sub={
            <span className="flex items-center gap-1">
              -{fmtM(lapInterest(state))}/lap
              <span className={`rounded-full px-1.5 font-bold ${LEV_STYLE[lev]}`}>{lev}</span>
            </span>
          }
          color="bg-rose-400 text-white"
        />
      </div>
    </div>
  )
}
