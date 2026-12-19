import type { Dispatch } from 'react'
import { COMPANIES } from '../data/companies'
import type { Action } from '../game/types'

export default function TitleScreen({ dispatch }: { dispatch: Dispatch<Action> }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 p-4">
      <div className="text-center">
        <div className="text-5xl">🏆</div>
        <h1 className="text-3xl font-black text-violet-700">Titan Tycoon</h1>
        <p className="text-lg font-bold text-pink-500">Capital Quest</p>
        <p className="mt-2 text-sm text-slate-600">
          Roll, invest, borrow wisely and grow to a <b>$1 Trillion</b> market cap.
        </p>
      </div>
      {COMPANIES.map((c) => (
        <button
          key={c.id}
          onClick={() => dispatch({ type: 'START', company: c, seed: Date.now() % 2147483647 })}
          className={`flex items-center gap-4 rounded-3xl bg-gradient-to-br ${c.gradient} p-4 text-left text-white shadow-lg transition active:scale-95`}
        >
          <span className="text-5xl">{c.emoji}</span>
          <span>
            <span className="block text-xl font-black">{c.name}</span>
            <span className="block text-sm opacity-90">{c.tagline}</span>
            <span className="mt-1 block text-xs font-bold opacity-90">Starting hype ×{c.startHype}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
