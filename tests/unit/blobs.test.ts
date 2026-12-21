import { describe, expect, it } from 'vitest'
import { CONTACT_BLOBS, blobFrame, followPosition, orbitPosition } from '~/utils/blobs'

const area = { width: 1000, height: 600 }

describe('orbitPosition', () => {
  it('starts 30% of the width right of the centre when phase is zero', () => {
    // Arrange
    const seed = { size: 200, phase: 0, speed: 0.5 }

    // Act
    const point = orbitPosition(seed, 0, area)

    // Assert
    expect(point.x).toBeCloseTo(500 + 300 - 100)
    expect(point.y).toBeCloseTo(300 - 100)
  })

  it('stays inside the 30% orbit around the centre over time', () => {
    // Arrange
    const seed = CONTACT_BLOBS[1]!
    const times = [0, 1.7, 5, 12.3, 40]

    // Act
    const points = times.map(time => orbitPosition(seed, time, area))

    // Assert
    points.forEach((point) => {
      const centreX = point.x + seed.size / 2
      const centreY = point.y + seed.size / 2
      expect(Math.abs(centreX - 500)).toBeLessThanOrEqual(300.0001)
      expect(Math.abs(centreY - 300)).toBeLessThanOrEqual(180.0001)
    })
  })
})

describe('followPosition', () => {
  it('centres the blob on the pointer', () => {
    // Arrange
    const seed = { size: 120, phase: 0, speed: 1 }

    // Act
    const point = followPosition(seed, { x: 400, y: 50 })

    // Assert
    expect(point).toEqual({ x: 340, y: -10 })
  })
})

describe('blobFrame', () => {
  it('makes only the first blob follow the pointer', () => {
    // Arrange
    const pointer = { x: 10, y: 20 }

    // Act
    const frameA = blobFrame(CONTACT_BLOBS, 3, area, pointer)
    const frameB = blobFrame(CONTACT_BLOBS, 3, area, { x: 900, y: 500 })

    // Assert
    expect(frameA).toHaveLength(6)
    expect(frameA[0]).not.toEqual(frameB[0])
    expect(frameA.slice(1)).toEqual(frameB.slice(1))
  })
})
