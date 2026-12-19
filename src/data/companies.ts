import type { Company } from '../game/types'

export const COMPANIES: Company[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    emoji: '📦',
    tagline: 'Everything store, everywhere logistics',
    startHype: 10,
    startCash: 600,
    gradient: 'from-amber-400 to-orange-500',
    accent: '#f59e0b',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    emoji: '🪟',
    tagline: 'Steady cloud empire, calmer markets',
    startHype: 11,
    startCash: 500,
    gradient: 'from-sky-400 to-blue-600',
    accent: '#3b82f6',
  },
  {
    id: 'nvidia',
    name: 'Nvidia',
    emoji: '🟩',
    tagline: 'AI rocket ship, sky-high hype',
    startHype: 13,
    startCash: 400,
    gradient: 'from-lime-400 to-green-600',
    accent: '#22c55e',
  },
]
