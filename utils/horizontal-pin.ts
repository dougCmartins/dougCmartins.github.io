/**
 * Pure math for the pinned horizontal row (Experience section).
 * The section stays fixed on screen while the vertical scroll moves the cards sideways,
 * one pixel of page scroll for one pixel of row scroll.
 */
import { clamp } from '~/utils/motion'

/**
 * Sticky offset of the stage. A stage taller than the screen scrolls until its bottom
 * reaches the bottom of the screen, and only then stays fixed. On very short screens it
 * never lifts more than `maxLift`, so the top of the cards stays below the menu bar.
 */
export function pinTop(viewportHeight: number, stageHeight: number, maxLift = Number.POSITIVE_INFINITY): number {
  return Math.min(0, Math.max(viewportHeight - stageHeight, -maxLift))
}

/** Height the section needs so the stage stays fixed while the row travels `distance` pixels. */
export function pinnedSectionHeight(stageHeight: number, distance: number): number {
  return Math.ceil(stageHeight + Math.max(0, distance))
}

/** How far the row has travelled (0 to 1), from the section top relative to the screen. */
export function pinProgress(sectionTop: number, stickyTop: number, distance: number): number {
  if (distance <= 0) {
    return 0
  }
  return clamp((stickyTop - sectionTop) / distance)
}

/** Page scroll position that shows the row moved `offset` pixels (used by the arrows). */
export function scrollYForOffset(sectionPageTop: number, stickyTop: number, offset: number): number {
  return Math.round(sectionPageTop - stickyTop + offset)
}
