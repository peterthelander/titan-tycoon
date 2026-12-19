import type { Dispatch, ReactNode } from 'react'
import { BOARD } from '../data/board'
import { fmtM } from '../game/format'
import { marketCap, upgradeCost, upgradeRevenue } from '../game/reducer'
import type { Action, GameState } from '../game/types'

export function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-indigo-950/50 p-3 sm:items-center">
      <div className="pop max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl">{children}</div>
    </div>
  )
}

const btn = 'w-full rounded-2xl px-4 py-3 text-base font-black shadow transition active:scale-95 disabled:opacity-40'

export default function Modals({ state, dispatch }: { state: GameState; dispatch: Dispatch<Action> }) {
  if (state.status !== 'playing') {
    const won = state.status === 'won'
    return (
      <Sheet>
        <div className="text-center">
          <div className="text-6xl">{won ? '🏆' : '💥'}</div>
          <h2 className="mt-2 text-2xl font-black">{won ? 'Trillion-Dollar Titan!' : 'Bankrupt!'}</h2>
          <p className="my-2 text-slate-600">
            {won ? `You hit $1T in year ${state.year}.` : `${state.company!.name} ran out of cash in year ${state.year}.`}
          </p>
          <button className={`${btn} bg-violet-600 text-white`} onClick={() => dispatch({ type: 'QUIT' })}>
            Play again
          </button>
        </div>
      </Sheet>
    )
  }
  const p = state.pending
  if (!p) return null

  if (p.kind === 'rd') {
    const sq = BOARD[p.square]
    const lvl = state.levels[p.square] ?? 0
    const cost = upgradeCost(sq, lvl)
    return (
      <Sheet>
        <div className="text-center">
          <div className="text-5xl">{sq.emoji}</div>
          <h2 className="text-xl font-black">{sq.name}</h2>
          <p className="text-sm text-slate-500">Upgrade to level {lvl + 1}</p>
          <div className="my-3 grid grid-cols-3 gap-2 text-sm font-bold">
            <div className="rounded-xl bg-rose-100 p-2">Cost<br />{fmtM(cost)}</div>
            <div className="rounded-xl bg-sky-100 p-2">Revenue<br />+{fmtM(upgradeRevenue(sq, lvl))}</div>
            <div className="rounded-xl bg-violet-100 p-2">Hype<br />+{sq.hypeGain}</div>
          </div>
          <div className="flex flex-col gap-2">
            <button disabled={cost >= state.cash} className={`${btn} bg-emerald-500 text-white`} onClick={() => dispatch({ type: 'BUY_RD' })}>
              Invest
            </button>
            <button className={`${btn} bg-slate-100`} onClick={() => dispatch({ type: 'DISMISS' })}>Skip</button>
          </div>
        </div>
      </Sheet>
    )
  }

  if (p.kind === 'credit') {
    const c = p.card
    return (
      <Sheet>
        <div className="rounded-2xl bg-gradient-to-br from-amber-300 to-orange-400 p-4 text-center">
          <div className="text-xs font-bold uppercase">🏦 Credit Desk · {c.type}</div>
          <div className="my-1 text-3xl font-black">{c.headline}</div>
          <div className="text-sm">{c.blurb}</div>
          <div className="mt-2 inline-block rounded-full bg-white/70 px-3 py-1 text-sm font-bold">
            {(c.ratePerLap * 100).toFixed(1)}% per lap · {fmtM(c.amount * c.ratePerLap)}/lap
            {c.dueInLaps ? ` · due in ${c.dueInLaps} laps` : ''}
          </div>
        </div>
        <p className="my-2 text-center text-xs italic text-slate-500">{c.nod}</p>
        <div className="flex flex-col gap-2">
          <button className={`${btn} bg-emerald-500 text-white`} onClick={() => dispatch({ type: 'TAKE_LOAN' })}>
            Take Loan +{fmtM(c.amount)}
          </button>
          <button className={`${btn} bg-slate-100`} onClick={() => dispatch({ type: 'DISMISS' })}>Skip</button>
        </div>
      </Sheet>
    )
  }

  if (p.kind === 'event') {
    const e = p.event
    return (
      <Sheet>
        <div className={`rounded-2xl p-4 text-center ${e.good ? 'bg-emerald-100' : 'bg-rose-100'}`}>
          <div className="text-5xl">{e.emoji}</div>
          <h2 className="text-xl font-black">{e.title}</h2>
          <p className="text-sm">{e.text}</p>
        </div>
        <button className={`${btn} mt-3 bg-violet-600 text-white`} onClick={() => dispatch({ type: 'DISMISS' })}>OK</button>
      </Sheet>
    )
  }

  if (p.kind === 'ipo') {
    const raise = Math.round(marketCap(state) * 0.15)
    return (
      <Sheet>
        <div className="text-center">
          <div className="text-5xl">📈</div>
          <h2 className="text-xl font-black">Equity Round</h2>
          <p className="my-2 text-sm text-slate-600">
            Raise <b>{fmtM(raise)}</b> cash. Dilution cuts market cap by 10% (stacks).
          </p>
          <div className="flex flex-col gap-2">
            <button className={`${btn} bg-violet-600 text-white`} onClick={() => dispatch({ type: 'TAKE_IPO' })}>Raise {fmtM(raise)}</button>
            <button className={`${btn} bg-slate-100`} onClick={() => dispatch({ type: 'DISMISS' })}>Skip</button>
          </div>
        </div>
      </Sheet>
    )
  }

  return (
    <Sheet>
      <div className="text-center">
        <div className="text-5xl">💸</div>
        <h2 className="mb-2 text-xl font-black">Pay Down Debt</h2>
        <div className="flex flex-col gap-2">
          {state.loans.map((l, i) => {
            const half = Math.round(l.principal / 2)
            return (
              <div key={l.card.id} className="rounded-2xl bg-emerald-50 p-3">
                <div className="text-sm font-bold">{l.card.headline} · {fmtM(l.principal)} owed</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button disabled={half >= state.cash} className={`${btn} bg-emerald-400 py-2 text-white`} onClick={() => dispatch({ type: 'REPAY', index: i, fraction: 0.5 })}>
                    Half {fmtM(half)}
                  </button>
                  <button disabled={l.principal >= state.cash} className={`${btn} bg-emerald-600 py-2 text-white`} onClick={() => dispatch({ type: 'REPAY', index: i, fraction: 1 })}>
                    All {fmtM(l.principal)}
                  </button>
                </div>
              </div>
            )
          })}
          <button className={`${btn} bg-slate-100`} onClick={() => dispatch({ type: 'DISMISS' })}>Done</button>
        </div>
      </div>
    </Sheet>
  )
}
