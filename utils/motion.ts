/**
 * Pure helpers for the scroll and pointer effects.
 * They hold no DOM state, so the motion plugin stays thin and these stay testable.
 */

export type SplitWord = {
  key: string
  chars: { key: string, char: string, delay: number }[]
}

export type CounterTarget = {
  prefix: string
  value: number
  suffix: string
  decimals: number
}

export type Flake = {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  rotate: number
  depth: 'far' | 'near'
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value))
}

/** Splits a text into words and characters, with a staggered delay per character. */
export function splitText(text: string, stepSeconds = 0.025): SplitWord[] {
  let index = 0
  return text.split(/\s+/).filter(Boolean).map((word, wordIndex) => ({
    key: `${wordIndex}-${word}`,
    chars: [...word].map((char, charIndex) => ({
      key: `${wordIndex}-${charIndex}`,
      char,
      delay: Number((index++ * stepSeconds).toFixed(3)),
    })),
  }))
}

/** Splits a paragraph into words for the scroll text fill. */
export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean)
}

/** How far an element has travelled through the viewport, from 0 to 1. */
export function viewProgress(top: number, height: number, viewport: number, start = 0.8, span = 0.4): number {
  return clamp((viewport * start - top) / (height + viewport * span))
}

/** Progress of a pinned section whose height is taller than the viewport. */
export function pinnedProgress(top: number, height: number, viewport: number): number {
  const distance = height - viewport
  if (distance <= 0) {
    return 0
  }
  return clamp(-top / distance)
}

/** Reads the first number of a label such as "12 mil+", "+40%" or "2,5 s". */
export function parseCounter(label: string): CounterTarget | undefined {
  const match = label.match(/^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/)
  if (!match) {
    return undefined
  }
  const [, prefix, raw, suffix] = match
  const decimalPart = raw.split(/[.,]/)[1]
  return {
    prefix,
    value: Number(raw.replace(',', '.')),
    suffix,
    decimals: decimalPart ? decimalPart.length : 0,
  }
}

export function formatCounter(target: CounterTarget, progress: number): string {
  const eased = 1 - Math.pow(1 - clamp(progress), 3)
  const value = (target.value * eased).toFixed(target.decimals)
  return `${target.prefix}${value}${target.suffix}`
}

/** Deterministic pseudo random numbers, so server and client render the same flakes. */
export function seededRandom(seed: number): () => number {
  let state = seed % 2147483647
  if (state <= 0) {
    state += 2147483646
  }
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

export function buildFlakes(count: number, seed = 7): Flake[] {
  const random = seededRandom(seed)
  return Array.from({ length: count }, (_, id) => {
    const near = id % 3 === 0
    return {
      id,
      left: Math.round(random() * 1000) / 10,
      size: Math.round(near ? 26 + random() * 30 : 8 + random() * 16),
      delay: -Math.round(random() * 240) / 10,
      duration: Math.round(near ? 16 + random() * 8 : 24 + random() * 12),
      rotate: Math.round(random() * 60),
      depth: near ? 'near' : 'far',
    }
  })
}
