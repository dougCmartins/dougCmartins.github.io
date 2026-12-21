import type { Ref } from 'vue'
import { pinProgress, pinTop, pinnedSectionHeight, scrollYForOffset } from '~/utils/horizontal-pin'

/** Pinning only runs with a mouse on a wide screen; touch keeps the native swipe. */
const PIN_QUERY = '(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const EDGE_TOLERANCE = 4
/** Space kept free for the floating menu bar above the cards. */
const MENU_CLEARANCE = 74

/**
 * Horizontal row driven by the vertical scroll: the section stays fixed on screen
 * while the page scroll moves the cards sideways, and moves back when scrolling up.
 * The side arrows scroll the page, so the arrows and the wheel never disagree.
 */
export function useHorizontalPin(
  section: Ref<HTMLElement | null>,
  stage: Ref<HTMLElement | null>,
  track: Ref<HTMLElement | null>,
) {
  const pinned = ref(false)
  const atStart = ref(true)
  const atEnd = ref(false)
  const sectionHeight = ref<number | null>(null)
  const stickyTop = ref(0)

  let distance = 0
  /** Last offset written by the page scroll, so the row's own scroll event is not echoed back. */
  let writtenLeft = 0
  let frame = 0
  let media: MediaQueryList | undefined
  let resizeObserver: ResizeObserver | undefined

  function updateEdges() {
    const row = track.value
    if (!row) {
      return
    }
    atStart.value = row.scrollLeft <= EDGE_TOLERANCE
    atEnd.value = row.scrollLeft + row.clientWidth >= row.scrollWidth - EDGE_TOLERANCE
  }

  function sectionPageTop(): number {
    return (section.value?.getBoundingClientRect().top ?? 0) + window.scrollY
  }

  function syncRow() {
    frame = 0
    const row = track.value
    if (!pinned.value || !row || !section.value) {
      return
    }
    const progress = pinProgress(section.value.getBoundingClientRect().top, stickyTop.value, distance)
    writtenLeft = Math.round(progress * distance)
    row.scrollLeft = writtenLeft
    updateEdges()
  }

  function onScroll() {
    if (!frame) {
      frame = requestAnimationFrame(syncRow)
    }
  }

  function measure() {
    const row = track.value
    const box = stage.value
    pinned.value = Boolean(media?.matches && row && box)
    if (!pinned.value || !row || !box) {
      sectionHeight.value = null
      stickyTop.value = 0
      updateEdges()
      return
    }
    distance = Math.max(0, row.scrollWidth - row.clientWidth)
    const rowTop = row.getBoundingClientRect().top - box.getBoundingClientRect().top
    stickyTop.value = pinTop(window.innerHeight, box.offsetHeight, rowTop - MENU_CLEARANCE)
    sectionHeight.value = pinnedSectionHeight(box.offsetHeight, distance)
    syncRow()
  }

  /** Keeps the page in step when the row moves by itself (keyboard focus, sideways swipe). */
  function onRowScroll() {
    updateEdges()
    const row = track.value
    if (!pinned.value || !row || !section.value) {
      return
    }
    if (Math.abs(row.scrollLeft - writtenLeft) > EDGE_TOLERANCE) {
      writtenLeft = row.scrollLeft
      window.scrollTo({ top: scrollYForOffset(sectionPageTop(), stickyTop.value, row.scrollLeft), behavior: 'instant' })
    }
  }

  /** A sideways trackpad gesture over the row scrolls the page, which moves the row. */
  function onRowWheel(event: WheelEvent) {
    if (!pinned.value || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) {
      return
    }
    event.preventDefault()
    window.scrollBy({ top: event.deltaX, behavior: 'instant' })
  }

  /** Moves one card forward or back. */
  function step(direction: 1 | -1) {
    const row = track.value
    const card = row?.querySelector<HTMLElement>('.experience-card')
    if (!row || !card) {
      return
    }
    const gap = Number.parseFloat(getComputedStyle(row).columnGap) || 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'instant' : 'smooth'
    const delta = direction * (card.offsetWidth + gap)

    if (!pinned.value) {
      row.scrollBy({ left: delta, behavior })
      return
    }
    const target = Math.min(distance, Math.max(0, row.scrollLeft + delta))
    window.scrollTo({ top: scrollYForOffset(sectionPageTop(), stickyTop.value, target), behavior })
  }

  onMounted(() => {
    media = window.matchMedia(PIN_QUERY)
    media.addEventListener('change', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    track.value?.addEventListener('scroll', onRowScroll, { passive: true })
    track.value?.addEventListener('wheel', onRowWheel, { passive: false })
    resizeObserver = new ResizeObserver(measure)
    if (stage.value) {
      resizeObserver.observe(stage.value)
    }
    measure()
  })

  onBeforeUnmount(() => {
    media?.removeEventListener('change', measure)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', measure)
    track.value?.removeEventListener('scroll', onRowScroll)
    track.value?.removeEventListener('wheel', onRowWheel)
    resizeObserver?.disconnect()
    cancelAnimationFrame(frame)
  })

  return { pinned, atStart, atEnd, sectionHeight, stickyTop, step }
}
