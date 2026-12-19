import type { Square } from '../game/types'

export const MAX_LEVEL = 7
export const GOAL = 1_000_000 // $M = $1T
export const BASE_MARKET_VALUE = 100 // $M, early R&D-stage value

export const BOARD: Square[] = [
  { kind: 'go', name: 'Fiscal Year End', emoji: '🏁' },
  { kind: 'rd', name: 'Cloud Hub', emoji: '☁️', baseCost: 150, baseRevenue: 40, hypeGain: 0.5 },
  { kind: 'event', name: 'Market Event', emoji: '🎲' },
  { kind: 'rd', name: 'AI Chip Lab', emoji: '🧠', baseCost: 200, baseRevenue: 50, hypeGain: 0.7 },
  { kind: 'credit', name: 'Credit Desk', emoji: '🏦' },
  { kind: 'rd', name: 'Logistics Network', emoji: '🚚', baseCost: 120, baseRevenue: 35, hypeGain: 0.4 },
  { kind: 'credit', name: 'Credit Desk', emoji: '🏦' },
  { kind: 'ipo', name: 'IPO / Equity Round', emoji: '📈' },
  { kind: 'paydown', name: 'Pay Down Debt', emoji: '💸' },
  { kind: 'rd', name: 'Acquire Startup', emoji: '🤝', baseCost: 250, baseRevenue: 60, hypeGain: 0.8 },
  { kind: 'event', name: 'Market Event', emoji: '🎲' },
  { kind: 'rd', name: 'Product Studio', emoji: '🛠️', baseCost: 100, baseRevenue: 30, hypeGain: 0.4 },
  { kind: 'credit', name: 'Credit Desk', emoji: '🏦' },
  { kind: 'rd', name: 'Data Centers', emoji: '🖥️', baseCost: 180, baseRevenue: 45, hypeGain: 0.5 },
  { kind: 'credit', name: 'Credit Desk', emoji: '🏦' },
  { kind: 'rd', name: 'Global Expansion', emoji: '🌍', baseCost: 220, baseRevenue: 55, hypeGain: 0.6 },
]

export const COST_GROWTH = 2.0
export const COST_SCALE = 3.5


export const REVENUE_GROWTH = 4.6
