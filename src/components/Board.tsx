import type { Dispatch } from 'react'
import { BOARD, GOAL, MAX_LEVEL } from '../data/board'
import { fmtM } from '../game/format'
import { marketCap } from '../game/reducer'
import type { Action, GameState, SquareKind } from '../game/types'

const COLORS: Record<SquareKind, string> = {
  go: 'bg-lime-300',
  rd: 'bg-sky-200',
  credit: 'bg-amber-200',
  event: 'bg-pink-200',
  ipo: 'bg-violet-300',
  paydown: 'bg-emerald-200',
}

// Clockwise around a 5x5 grid starting top-left.
function cell(i: number): [number, number] {
  if (i <= 4) return [0, i]
  if (i <= 7) return [i - 4, 4]
  if (i <= 12) return [4, 12 - i]
  return [16 - i, 0]
}

const DIE = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅']

export default function Board({ state, dispatch }: { state: GameState; dispatch: Dispatch<Action> }) {
  const cap = marketCap(state)
  const pct = Math.min(100, (cap / GOAL) * 100)
  const stage = cap < 1000 ? 'Startup' : cap < 20_000 ? 'Scale-up' : cap < 200_000 ? 'Giant' : 'Titan'
  const canRoll = state.status === 'playing' && !state.pending

  return (
    <div className="grid aspect-square w-full grid-cols-5 grid-rows-5 gap-1 rounded-3xl bg-white/60 p-1.5 shadow-xl">
      {BOARD.map((sq, i) => {
        const [r, c] = cell(i)
        const lvl = state.levels[i] ?? 0
        return (
          <div
            key={i}
            style={{ gridRow: r + 1, gridColumn: c + 1 }}
            className={`relative flex flex-col items-center justify-center rounded-xl text-center ${COLORS[sq.kind]} ${
              state.position === i ? 'ring-4 ring-violet-600' : ''
            }`}
          >
            <span className="text-xl leading-none sm:text-2xl">{sq.emoji}</span>
            <span className="mt-0.5 text-[8px] font-bold leading-none sm:text-[10px]">
              {sq.kind === 'go' ? 'GO' : sq.kind === 'rd' ? `Lv ${lvl}/${MAX_LEVEL}` : ''}
            </span>
            {state.position === i && (
              <span className="absolute -top-2 text-lg drop-shadow">{state.company!.emoji}</span>
            )}
          </div>
        )
      })}
      <div
        style={{ gridRow: '2 / 5', gridColumn: '2 / 5' }}
        className={`flex flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-br ${state.company!.gradient} p-2 text-white`}
      >
        <div className="text-4xl">{state.company!.emoji}</div>
        <div className="text-xs font-black uppercase">{stage}</div>
        <div className="w-full">
          <div className="h-2.5 overflow-hidden rounded-full bg-white/40">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${Math.max(pct, 1)}%` }} />
          </div>
          <div className="mt-0.5 text-center text-[10px] font-bold">
            {fmtM(cap)} / $1T
          </div>
        </div>
        <div className="text-3xl leading-none">
          {state.dice ? `${DIE[state.dice[0]]} ${DIE[state.dice[1]]}` : '🎲'}
        </div>
        <button
          disabled={!canRoll}
          onClick={() => dispatch({ type: 'ROLL' })}
          className="rounded-full bg-white px-5 py-2 text-base font-black text-violet-700 shadow-lg transition active:scale-95 disabled:opacity-50"
        >
          Roll Dice
        </button>
      </div>
    </div>
  )
}
