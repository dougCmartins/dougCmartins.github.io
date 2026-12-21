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
  top: number
  size: number
  opacity: number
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
      top: Math.round(random() * 1000) / 10,
      size: Math.round(near ? 30 + random() * 40 : 10 + random() * 16),
      opacity: Math.round((0.3 + random() * 0.6) * 100) / 100,
      rotate: Math.round(random() * 60),
      depth: near ? 'near' : 'far',
    }
  })
}

export type PageReadyHooks = {
  hook: (name: 'page:finish' | 'page:transition:finish', callback: () => void) => unknown
}

/**
 * Runs a task once the new page is in the DOM.
 * With the out-in page transition, page:finish fires while the old page is still on screen,
 * so the task also runs on page:transition:finish, after the new page has entered.
 * page:finish stays as the fallback for navigations without a transition.
 */
export function onPageReady(hooks: PageReadyHooks, task: () => void): void {
  hooks.hook('page:finish', task)
  hooks.hook('page:transition:finish', task)
}
