/** Core Web Vitals shown in the footer, measured in the visitor's own browser. */
export type VitalName = 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB'
export type VitalRating = 'good' | 'needs-improvement' | 'poor'

export type VitalReading = {
  name: VitalName
  value: number | null
  rating: VitalRating | null
}

export const VITAL_ORDER: readonly VitalName[] = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB']

/** Google thresholds: [good up to, needs improvement up to]. */
export const VITAL_THRESHOLDS: Record<VitalName, readonly [number, number]> = {
  LCP: [2500, 4000],
  INP: [200, 500],
  CLS: [0.1, 0.25],
  FCP: [1800, 3000],
  TTFB: [800, 1800],
}

export function rateVital(name: VitalName, value: number): VitalRating {
  const [good, poor] = VITAL_THRESHOLDS[name]
  if (value <= good) {
    return 'good'
  }
  return value <= poor ? 'needs-improvement' : 'poor'
}

/** CLS has no unit; the rest are times shown in ms below one second and in s above it. */
export function formatVital(name: VitalName, value: number | null, locale: string): string {
  if (value === null) {
    return '—'
  }
  if (name === 'CLS') {
    return new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
  }
  if (value < 1000) {
    return `${Math.round(value)} ms`
  }
  return `${new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value / 1000)} s`
}

export function emptyReadings(): VitalReading[] {
  return VITAL_ORDER.map(name => ({ name, value: null, rating: null }))
}
