import { BASE_MARKET_VALUE, BOARD, COST_GROWTH, COST_SCALE, GOAL, MAX_LEVEL, REVENUE_GROWTH } from '../data/board'
import { EVENTS } from '../data/events'
import deck from '../data/creditAgreements.json'
import { fmtM as fmt } from './format'
import { randInt } from './rng'
import type { Action, CreditCard, GameState, Square } from './types'

export const initialState: GameState = {
  screen: 'title',
  company: null,
  seed: 1,
  position: 0,
  year: 1,
  cash: 0,
  revenue: 0,
  hype: 0,
  dilution: 1,
  levels: {},
  loans: [],
  lapInterestMult: 1,
  lapRevenueMult: 1,
  dice: null,
  phase: 'idle',
  moveLeft: 0,
  pending: null,
  status: 'playing',
  log: [],
}

export const marketCap = (s: GameState) => (BASE_MARKET_VALUE + s.revenue * s.hype) * s.dilution
export const totalDebt = (s: GameState) => s.loans.reduce((a, l) => a + l.principal, 0)
export const lapInterest = (s: GameState) =>
  s.loans.reduce((a, l) => a + l.principal * l.card.ratePerLap, 0)

export type Leverage = 'Safe' | 'Caution' | 'Danger'
export function leverage(s: GameState): Leverage {
  const interest = lapInterest(s)
  if (interest === 0) return 'Safe'
  if (interest > s.revenue) return 'Danger'
  if (interest > s.revenue * 0.5) return 'Caution'
  return 'Safe'
}

export const upgradeCost = (sq: Square, level: number) => Math.round(sq.baseCost! * COST_SCALE * COST_GROWTH ** level)
export const upgradeRevenue = (sq: Square, level: number) => Math.round(sq.baseRevenue! * REVENUE_GROWTH ** level)

export function cardsFor(s: GameState): CreditCard[] {
  return (deck as Record<string, CreditCard[]>)[s.company!.id]
}

// Real-world amounts are the baseline; offers grow with market cap relative to when the card unlocks.
export function scaleCard(card: CreditCard, cap: number): CreditCard {
  const ref = Math.max(card.unlockMarketCap, 1000)
  const amount = Math.round(card.amount * Math.max(1, cap / ref))
  return { ...card, amount, headline: card.headline.replace(/^\$[\d.]+[BM]/, fmt(amount)) }
}

export function availableCards(s: GameState): CreditCard[] {
  const cap = marketCap(s)
  return cardsFor(s).filter(
    (c) => cap >= c.unlockMarketCap && !s.loans.some((l) => l.card.id === c.id),
  )
}

const log = (s: GameState, msg: string): string[] => [msg, ...s.log].slice(0, 40)

// Applies win/bankruptcy checks after any state change.
function settle(s: GameState): GameState {
  if (s.status !== 'playing') return s
  if (s.cash <= 0) {
    return { ...s, cash: Math.max(0, s.cash), status: 'bankrupt', pending: null, log: log(s, '💥 Bankruptcy! Cash hit $0.') }
  }
  if (marketCap(s) >= GOAL) {
    return { ...s, status: 'won', pending: null, log: log(s, '🏆 $1 Trillion Market Cap reached!') }
  }
  return s
}

function passGo(s: GameState): GameState {
  const revenue = s.revenue * s.lapRevenueMult
  let interest = lapInterest(s) * s.lapInterestMult
  let repaid = 0
  const loans = s.loans
    .map((l) => ({ ...l, lapsLeft: l.lapsLeft === null ? null : l.lapsLeft - 1 }))
    .filter((l) => {
      if (l.lapsLeft !== null && l.lapsLeft <= 0) {
        repaid += l.principal
        return false
      }
      return true
    })
  interest = Math.round(interest)
  const cash = s.cash + revenue - interest - repaid
  let msg = `🗓️ Year ${s.year} closed: +${fmt(revenue)} revenue, -${fmt(interest)} interest`
  if (repaid) msg += `, -${fmt(repaid)} loan due`
  return {
    ...s,
    year: s.year + 1,
    cash,
    loans,
    lapInterestMult: 1,
    lapRevenueMult: 1,
    log: log(s, msg),
  }
}

function land(s: GameState): GameState {
  const sq = BOARD[s.position]
  switch (sq.kind) {
    case 'rd': {
      const lvl = s.levels[s.position] ?? 0
      if (lvl >= MAX_LEVEL) return { ...s, log: log(s, `${sq.emoji} ${sq.name} is fully upgraded.`) }
      return { ...s, pending: { kind: 'rd', square: s.position } }
    }
    case 'credit': {
      const cards = availableCards(s)
      if (!cards.length) return { ...s, log: log(s, '🏦 Credit Desk: no agreements available yet.') }
      const [i, seed] = randInt(s.seed, cards.length)
      return { ...s, seed, pending: { kind: 'credit', card: scaleCard(cards[i], marketCap(s)) } }
    }
    case 'event': {
      const [i, seed] = randInt(s.seed, EVENTS.length)
      const e = EVENTS[i]
      const cashDelta = (e.cashFlat ?? 0) + Math.round(s.cash * (e.cashPct ?? 0))
      const next: GameState = {
        ...s,
        seed,
        cash: s.cash + cashDelta,
        revenue: Math.round(s.revenue * (1 + (e.revenuePct ?? 0))),
        hype: Math.max(1, s.hype + (e.hypeDelta ?? 0)),
        lapInterestMult: s.lapInterestMult * (e.interestMult ?? 1),
        lapRevenueMult: s.lapRevenueMult * (e.revenueMult ?? 1),
        pending: { kind: 'event', event: e },
      }
      return { ...next, log: log(next, `${e.emoji} ${e.title}: ${e.text}`) }
    }
    case 'ipo':
      return { ...s, pending: { kind: 'ipo' } }
    case 'paydown':
      if (!s.loans.length) return { ...s, log: log(s, '💸 Pay Down Debt: no active loans.') }
      return { ...s, pending: { kind: 'paydown' } }
    default:
      return s
  }
}

export function reducer(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'START':
      return {
        ...initialState,
        screen: 'play',
        company: a.company,
        seed: a.seed,
        cash: a.company.startCash,
        hype: a.company.startHype,
        log: [`${a.company.emoji} ${a.company.name} founded. Reach $1T market cap!`],
      }
    case 'QUIT':
      return initialState
    case 'ROLL': {
      if (s.status !== 'playing' || s.pending || s.phase !== 'idle') return s
      const [r1, s1] = randInt(s.seed, 6)
      const [r2, s2] = randInt(s1, 6)
      const roll = r1 + r2 + 2
      return {
        ...s,
        seed: s2,
        dice: [r1 + 1, r2 + 1],
        phase: 'rolling',
        moveLeft: roll,
        log: log(s, `🎲 Rolled ${roll}.`),
      }
    }
    case 'BEGIN_MOVE':
      return s.phase === 'rolling' ? { ...s, phase: 'moving' } : s
    case 'STEP': {
      if (s.phase !== 'moving') return s
      let next: GameState = { ...s, position: (s.position + 1) % BOARD.length, moveLeft: s.moveLeft - 1 }
      if (next.position === 0) next = passGo(next)
      next = settle(next)
      if (next.status !== 'playing') return { ...next, phase: 'idle', moveLeft: 0 }
      return { ...next, phase: next.moveLeft <= 0 ? 'landing' : 'moving' }
    }
    case 'LAND':
      return s.phase === 'landing' ? settle(land({ ...s, phase: 'idle' })) : s
    case 'BUY_RD': {
      if (s.pending?.kind !== 'rd') return s
      const sq = BOARD[s.pending.square]
      const lvl = s.levels[s.pending.square] ?? 0
      const cost = upgradeCost(sq, lvl)
      if (cost >= s.cash) return s
      const next: GameState = {
        ...s,
        cash: s.cash - cost,
        revenue: s.revenue + upgradeRevenue(sq, lvl),
        hype: s.hype + sq.hypeGain!,
        levels: { ...s.levels, [s.pending.square]: lvl + 1 },
        pending: null,
      }
      return settle({ ...next, log: log(next, `${sq.emoji} ${sq.name} → Lv ${lvl + 1} (-${fmt(cost)})`) })
    }
    case 'TAKE_LOAN': {
      if (s.pending?.kind !== 'credit') return s
      const c = s.pending.card
      const next: GameState = {
        ...s,
        cash: s.cash + c.amount,
        loans: [...s.loans, { card: c, principal: c.amount, lapsLeft: c.dueInLaps }],
        pending: null,
      }
      return settle({ ...next, log: log(next, `🏦 Drew ${c.headline}: +${fmt(c.amount)} cash`) })
    }
    case 'TAKE_IPO': {
      if (s.pending?.kind !== 'ipo') return s
      const raise = Math.round(marketCap(s) * 0.15)
      const next: GameState = { ...s, cash: s.cash + raise, dilution: s.dilution * 0.75, pending: null }
      return settle({ ...next, log: log(next, `📈 Equity round raised ${fmt(raise)} (market cap -25%)`) })
    }
    case 'REPAY': {
      if (s.pending?.kind !== 'paydown') return s
      const loan = s.loans[a.index]
      if (!loan) return s
      const amount = Math.round(loan.principal * a.fraction)
      if (amount >= s.cash) return s
      const loans = s.loans
        .map((l, i) => (i === a.index ? { ...l, principal: l.principal - amount } : l))
        .filter((l) => l.principal > 0)
      const next: GameState = { ...s, cash: s.cash - amount, loans, pending: loans.length ? s.pending : null }
      return settle({ ...next, log: log(next, `💸 Repaid ${fmt(amount)} on ${loan.card.headline}`) })
    }
    case 'DISMISS':
      return s.pending ? settle({ ...s, pending: null }) : s
  }
}
