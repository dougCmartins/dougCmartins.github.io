/**
 * Liquid blob motion for the contact call to action, same recipe as the concept page:
 * the first blob follows the pointer and the others orbit the section centre on
 * Lissajous paths. Pure maths only, so the component stays thin and this stays testable.
 */

export type BlobSeed = {
  size: number
  phase: number
  speed: number
}

export type BlobPoint = {
  x: number
  y: number
}

export type Area = {
  width: number
  height: number
}

/** Six blobs, 120–240 px, phases and speeds spread like the concept's random values. */
export const CONTACT_BLOBS: readonly BlobSeed[] = [
  { size: 170, phase: 0, speed: 0.5 },
  { size: 230, phase: 0.8, speed: 0.34 },
  { size: 140, phase: 2.1, speed: 0.62 },
  { size: 200, phase: 3.3, speed: 0.41 },
  { size: 125, phase: 4.4, speed: 0.55 },
  { size: 185, phase: 5.6, speed: 0.38 },
]

const ORBIT_RATIO = 0.3
const VERTICAL_SPEED_RATIO = 1.3

/** Top-left corner of an orbiting blob at `time` seconds. */
export function orbitPosition(seed: BlobSeed, time: number, area: Area): BlobPoint {
  const half = seed.size / 2
  return {
    x: area.width / 2 + Math.cos(time * seed.speed + seed.phase) * area.width * ORBIT_RATIO - half,
    y: area.height / 2 + Math.sin(time * seed.speed * VERTICAL_SPEED_RATIO + seed.phase) * area.height * ORBIT_RATIO - half,
  }
}

/** Top-left corner of the leader blob, centred on the pointer (section coordinates). */
export function followPosition(seed: BlobSeed, pointer: BlobPoint): BlobPoint {
  const half = seed.size / 2
  return { x: pointer.x - half, y: pointer.y - half }
}

/** Every blob position for one frame: index 0 follows the pointer, the rest orbit. */
export function blobFrame(seeds: readonly BlobSeed[], time: number, area: Area, pointer: BlobPoint): BlobPoint[] {
  return seeds.map((seed, index) => index === 0 ? followPosition(seed, pointer) : orbitPosition(seed, time, area))
}
