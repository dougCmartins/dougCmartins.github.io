import { describe, expect, it } from 'vitest'
import { pinProgress, pinTop, pinnedSectionHeight, scrollYForOffset } from '~/utils/horizontal-pin'

describe('pinTop', () => {
  it('pins at the top of the screen when the stage fits', () => {
    // Arrange
    const viewport = 900
    const stage = 860

    // Act
    const top = pinTop(viewport, stage)

    // Assert
    expect(top).toBe(0)
  })

  it('pins with the stage bottom on the screen bottom when the stage is taller', () => {
    // Arrange
    const viewport = 650
    const stage = 820

    // Act
    const top = pinTop(viewport, stage)

    // Assert
    expect(top).toBe(-170)
  })

  it('never lifts the stage more than the allowed amount on short screens', () => {
    // Arrange
    const viewport = 650
    const stage = 880
    const maxLift = 150

    // Act
    const top = pinTop(viewport, stage, maxLift)

    // Assert
    expect(top).toBe(-150)
  })
})

describe('pinnedSectionHeight', () => {
  it('adds the row travel to the stage height', () => {
    // Arrange
    const stage = 900
    const distance = 1800.4

    // Act
    const height = pinnedSectionHeight(stage, distance)

    // Assert
    expect(height).toBe(2701)
  })

  it('ignores a negative travel', () => {
    // Arrange / Act
    const height = pinnedSectionHeight(900, -20)

    // Assert
    expect(height).toBe(900)
  })
})

describe('pinProgress', () => {
  it('goes from 0 to 1 while the section scrolls through the travel distance', () => {
    // Arrange
    const tops = [100, 0, -500, -1000, -1500]

    // Act
    const progress = tops.map(top => pinProgress(top, 0, 1000))

    // Assert
    expect(progress).toEqual([0, 0, 0.5, 1, 1])
  })

  it('returns 0 when the row has nowhere to go', () => {
    // Arrange / Act
    const progress = pinProgress(-300, 0, 0)

    // Assert
    expect(progress).toBe(0)
  })
})

describe('scrollYForOffset', () => {
  it('maps a row offset back to the page scroll that shows it', () => {
    // Arrange
    const sectionPageTop = 2000
    const stickyTop = -100

    // Act
    const y = scrollYForOffset(sectionPageTop, stickyTop, 460)

    // Assert
    expect(y).toBe(2560)
    expect(pinProgress(sectionPageTop - y, stickyTop, 1000) * 1000).toBe(460)
  })
})
