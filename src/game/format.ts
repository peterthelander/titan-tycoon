// Amounts are stored in $ millions.
export function fmtM(m: number): string {
  const sign = m < 0 ? '-' : ''
  const a = Math.abs(m)
  if (a >= 1_000_000) return `${sign}$${(a / 1_000_000).toFixed(2)}T`
  if (a >= 1000) return `${sign}$${(a / 1000).toFixed(a >= 10_000 ? 1 : 2)}B`
  return `${sign}$${Math.round(a)}M`
}
