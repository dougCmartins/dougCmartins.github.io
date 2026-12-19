import { describe, expect, it } from 'vitest'
import { buildFlakes, clamp, formatCounter, parseCounter, pinnedProgress, splitText, splitWords, viewProgress } from '~/utils/motion'

describe('clamp', () => {
  it('keeps the value inside the range', () => {
    // Arrange
    const values = [-1, 0.5, 2]

    // Act
    const result = values.map(value => clamp(value))

    // Assert
    expect(result).toEqual([0, 0.5, 1])
  })
})

describe('splitText', () => {
  it('splits words into characters with a growing delay', () => {
    // Arrange
    const text = 'Ab  C'

    // Act
    const words = splitText(text, 0.1)

    // Assert
    expect(words.map(word => word.chars.map(item => item.char).join(''))).toEqual(['Ab', 'C'])
    expect(words.flatMap(word => word.chars.map(item => item.delay))).toEqual([0, 0.1, 0.2])
  })
})

describe('splitWords', () => {
  it('ignores repeated whitespace', () => {
    // Arrange
    const text = ' Código   cuidadoso. '

    // Act
    const words = splitWords(text)

    // Assert
    expect(words).toEqual(['Código', 'cuidadoso.'])
  })
})

describe('viewProgress', () => {
  it('is 0 before the element reaches the start line and 1 after it passes', () => {
    // Arrange
    const viewport = 1000

    // Act
    const before = viewProgress(900, 200, viewport)
    const after = viewProgress(-1000, 200, viewport)

    // Assert
    expect(before).toBe(0)
    expect(after).toBe(1)
  })
})

describe('pinnedProgress', () => {
  it('maps the scrolled distance of a tall section to 0..1', () => {
    // Arrange
    const height = 3000
    const viewport = 1000

    // Act
    const half = pinnedProgress(-1000, height, viewport)
    const flat = pinnedProgress(-1000, 800, viewport)

    // Assert
    expect(half).toBe(0.5)
    expect(flat).toBe(0)
  })
})

describe('parseCounter', () => {
  it('reads prefix, number and suffix', () => {
    // Arrange
    const labels = ['12 mil+', '+40%', '2,5 s', 'sem número']

    // Act
    const targets = labels.map(label => parseCounter(label))

    // Assert
    expect(targets[0]).toEqual({ prefix: '', value: 12, suffix: ' mil+', decimals: 0 })
    expect(targets[1]).toEqual({ prefix: '+', value: 40, suffix: '%', decimals: 0 })
    expect(targets[2]).toEqual({ prefix: '', value: 2.5, suffix: ' s', decimals: 1 })
    expect(targets[3]).toBeUndefined()
  })
})

describe('formatCounter', () => {
  it('ends exactly on the target value', () => {
    // Arrange
    const target = { prefix: '', value: 9, suffix: '', decimals: 0 }

    // Act
    const start = formatCounter(target, 0)
    const end = formatCounter(target, 1)

    // Assert
    expect(start).toBe('0')
    expect(end).toBe('9')
  })
})

describe('buildFlakes', () => {
  it('is deterministic so server and client render the same markup', () => {
    // Arrange
    const count = 12

    // Act
    const first = buildFlakes(count)
    const second = buildFlakes(count)

    // Assert
    expect(first).toEqual(second)
    expect(first).toHaveLength(count)
    expect(first.every(flake => flake.left >= 0 && flake.left <= 100)).toBe(true)
  })
})
