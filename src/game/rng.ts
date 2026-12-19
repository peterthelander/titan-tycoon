// mulberry32: returns [value in [0,1), nextSeed]
export function nextRandom(seed: number): [number, number] {
  const s = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, s]
}

export function randInt(seed: number, n: number): [number, number] {
  const [v, s] = nextRandom(seed)
  return [Math.floor(v * n), s]
}
