import type { MarketEvent } from '../game/types'

export const EVENTS: MarketEvent[] = [
  { id: 'fed-hike', title: 'Fed Rate Hike', emoji: '🏛️', good: false, text: 'Interest costs +50% at the next fiscal year end.', interestMult: 1.5 },
  { id: 'viral', title: 'Viral Product Launch', emoji: '🚀', good: true, text: 'Revenue per lap +10%, hype +0.5.', revenuePct: 0.1, hypeDelta: 0.5 },
  { id: 'antitrust', title: 'Antitrust Audit', emoji: '⚖️', good: false, text: 'Legal bills eat 10% of cash. Hype -0.5.', cashPct: -0.1, hypeDelta: -0.5 },
  { id: 'lawsuit', title: 'Class Action Lawsuit', emoji: '📜', good: false, text: 'Settlement costs 15% of cash.', cashPct: -0.15 },
  { id: 'supply', title: 'Supply Chain Crunch', emoji: '📦', good: false, text: 'Next fiscal year revenue -25%.', revenueMult: 0.75 },
  { id: 'bull', title: 'Bull Market Rally', emoji: '🐂', good: true, text: 'Investors cheer! Hype +1.5.', hypeDelta: 1.5 },
  { id: 'grant', title: 'Government Contract', emoji: '🏗️', good: true, text: 'A surprise contract pays out cash.', cashFlat: 100 },
  { id: 'cyber', title: 'Data Breach', emoji: '🔓', good: false, text: 'Cleanup costs cash. Hype -1.', cashFlat: -80, hypeDelta: -1 },
]
