<template>
  <div ref="root" class="blobs" :class="{ 'is-ready': ready }" aria-hidden="true">
    <i
      v-for="(blob, index) in CONTACT_BLOBS"
      :key="index"
      class="blob"
      :style="{ width: `${blob.size}px`, height: `${blob.size}px` }"
    />
  </div>
</template>

<script setup lang="ts">
import { CONTACT_BLOBS, blobFrame, type BlobPoint } from '~/utils/blobs'

/**
 * Concept-page liquid blobs: one blob chases the pointer, five orbit the centre,
 * and the section's goo filter melts them together. The rAF loop only runs while
 * the section is on screen; with reduced motion the blobs are placed once and stay still.
 */

const root = ref<HTMLElement | null>(null)
const ready = ref(false)

let section: HTMLElement | null = null
let pointer: BlobPoint = { x: 0, y: 0 }
let pointerSet = false
let frameId = 0
let observer: IntersectionObserver | undefined
let reduce: MediaQueryList | undefined
let idleId = 0

function area() {
  return { width: section?.clientWidth ?? 0, height: section?.clientHeight ?? 0 }
}

function render(time: number) {
  const size = area()
  if (!pointerSet) {
    pointer = { x: size.width / 2, y: 0 }
  }
  blobFrame(CONTACT_BLOBS, time, size, pointer).forEach((point, index) => {
    const el = root.value?.children[index] as HTMLElement | undefined
    if (el) {
      el.style.transform = `translate3d(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0)`
    }
  })
}

function loop() {
  render(performance.now() / 1000)
  frameId = requestAnimationFrame(loop)
}

function start() {
  if (!frameId && !reduce?.matches) {
    frameId = requestAnimationFrame(loop)
  }
}

function stop() {
  cancelAnimationFrame(frameId)
  frameId = 0
}

function onPointerMove(event: PointerEvent) {
  if (!section) {
    return
  }
  const rect = section.getBoundingClientRect()
  pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
  pointerSet = true
}

function setup() {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  section = root.value?.parentElement ?? null
  render(0)
  ready.value = true
  if (!section) {
    return
  }
  observer = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()))
  observer.observe(section)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
}

// The section sits at the bottom of the page: wait for an idle slot so hydration stays light.
onMounted(() => {
  if ('requestIdleCallback' in window) {
    idleId = window.requestIdleCallback(setup, { timeout: 2000 })
  }
  else {
    idleId = globalThis.setTimeout(setup, 200) as unknown as number
  }
})

onBeforeUnmount(() => {
  if ('cancelIdleCallback' in window) {
    window.cancelIdleCallback(idleId)
  }
  window.clearTimeout(idleId)
  stop()
  observer?.disconnect()
  window.removeEventListener('pointermove', onPointerMove)
})
</script>
