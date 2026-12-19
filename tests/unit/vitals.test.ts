import { describe, expect, it } from 'vitest'
import { emptyReadings, formatVital, rateVital } from '~/utils/vitals'

describe('rateVital', () => {
  it('uses the Google thresholds for each metric', () => {
    // Arrange
    const samples = [['LCP', 2400], ['LCP', 3000], ['INP', 600], ['CLS', 0.1]] as const

    // Act
    const ratings = samples.map(([name, value]) => rateVital(name, value))

    // Assert
    expect(ratings).toEqual(['good', 'needs-improvement', 'poor', 'good'])
  })
})

describe('formatVital', () => {
  it('shows ms below one second, seconds above it and CLS without unit', () => {
    // Arrange
    const locale = 'pt-BR'

    // Act
    const fast = formatVital('INP', 48.4, locale)
    const slow = formatVital('LCP', 1234, locale)
    const shift = formatVital('CLS', 0, locale)
    const missing = formatVital('INP', null, locale)

    // Assert
    expect(fast).toBe('48 ms')
    expect(slow).toBe('1,2 s')
    expect(shift).toBe('0,00')
    expect(missing).toBe('—')
  })
})

describe('emptyReadings', () => {
  it('starts every metric without a value', () => {
    // Arrange
    const expectedNames = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB']

    // Act
    const readings = emptyReadings()

    // Assert
    expect(readings.map(reading => reading.name)).toEqual(expectedNames)
    expect(readings.every(reading => reading.value === null)).toBe(true)
  })
})
