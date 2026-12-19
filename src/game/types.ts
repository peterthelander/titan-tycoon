export type CompanyId = 'amazon' | 'microsoft' | 'nvidia'

export interface CreditCard {
  id: string
  headline: string
  type: string
  blurb: string
  nod: string
  amount: number // $M
  ratePerLap: number
  unlockMarketCap: number // $M
  dueInLaps: number | null
}

export interface Company {
  id: CompanyId
  name: string
  emoji: string
  tagline: string
  startHype: number
  startCash: number // $M
  gradient: string
  accent: string
}

export type SquareKind = 'go' | 'rd' | 'credit' | 'event' | 'ipo' | 'paydown'

export interface Square {
  kind: SquareKind
  name: string
  emoji: string
  baseCost?: number
  baseRevenue?: number
  hypeGain?: number
}

export interface ActiveLoan {
  card: CreditCard
  principal: number
  lapsLeft: number | null
}

export interface MarketEvent {
  id: string
  title: string
  emoji: string
  text: string
  good: boolean
  cashPct?: number
  cashFlat?: number
  revenuePct?: number
  hypeDelta?: number
  interestMult?: number // applies to next fiscal year end only
  revenueMult?: number // applies to next fiscal year end only
}

export type Pending =
  | { kind: 'rd'; square: number }
  | { kind: 'credit'; card: CreditCard }
  | { kind: 'event'; event: MarketEvent }
  | { kind: 'ipo' }
  | { kind: 'paydown' }
  | null

export type Phase = 'idle' | 'rolling' | 'moving' | 'landing'

export type Status = 'playing' | 'won' | 'bankrupt'

export interface GameState {
  screen: 'title' | 'play'
  company: Company | null
  seed: number
  position: number
  year: number
  cash: number
  revenue: number
  hype: number
  dilution: number
  levels: Record<number, number>
  loans: ActiveLoan[]
  lapInterestMult: number
  lapRevenueMult: number
  dice: [number, number] | null
  phase: Phase
  moveLeft: number
  pending: Pending
  status: Status
  log: string[]
}

export type Action =
  | { type: 'START'; company: Company; seed: number }
  | { type: 'ROLL' }
  | { type: 'BEGIN_MOVE' }
  | { type: 'STEP' }
  | { type: 'LAND' }
  | { type: 'BUY_RD' }
  | { type: 'TAKE_LOAN' }
  | { type: 'TAKE_IPO' }
  | { type: 'REPAY'; index: number; fraction: number }
  | { type: 'DISMISS' }
  | { type: 'QUIT' }
