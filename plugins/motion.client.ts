import { clamp, formatCounter, parseCounter, pinnedProgress, viewProgress } from '~/utils/motion'

/**
 * Scroll and pointer effects for the "6 layers" redesign.
 * One rAF per input event (no endless loop), nothing runs with reduced motion,
 * and pointer effects only run with a fine pointer. Pages opt in through data attributes.
 */

type Elements = {
  glassNav: HTMLElement | null
  parallax: HTMLElement[]
  spotlights: HTMLElement[]
  marquees: HTMLElement[]
  fills: { root: HTMLElement, words: HTMLElement[] }[]
  hscroll: { root: HTMLElement, track: HTMLElement }[]
  stackCards: HTMLElement[]
  revealImages: HTMLElement[]
}

const WIDE_SCREEN = '(min-width: 901px)'

export default defineNuxtPlugin((nuxtApp) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
  const wide = window.matchMedia(WIDE_SCREEN)

  let els: Elements = emptyElements()
  let frameQueued = false
  let lastScroll = window.scrollY
  let velocity = 0
  let counterObserver: IntersectionObserver | undefined

  function emptyElements(): Elements {
    return { glassNav: null, parallax: [], spotlights: [], marquees: [], fills: [], hscroll: [], stackCards: [], revealImages: [] }
  }

  function all(selector: string): HTMLElement[] {
    return [...document.querySelectorAll<HTMLElement>(selector)]
  }

  function collect() {
    els = {
      glassNav: document.querySelector<HTMLElement>('[data-glass-nav]'),
      parallax: all('[data-parallax]'),
      spotlights: all('[data-spotlight]'),
      marquees: all('[data-marquee]'),
      fills: all('[data-text-fill]').map(root => ({ root, words: [...root.querySelectorAll<HTMLElement>('.fill-word')] })),
      hscroll: all('[data-hscroll]').flatMap((root) => {
        const track = root.querySelector<HTMLElement>('[data-hscroll-track]')
        return track ? [{ root, track }] : []
      }),
      stackCards: all('[data-stack-card]'),
      revealImages: all('[data-reveal-image]'),
    }
    layoutPinned()
    bindPointerEffects()
    observeCounters()
    queueFrame()
  }

  /* Horizontal scroll: the section gets the height the track needs, so the page scrolls it sideways. */
  function layoutPinned() {
    const pinned = wide.matches && !reduce.matches
    els.hscroll.forEach(({ root, track }) => {
      root.classList.toggle('is-pinned', pinned)
      if (!pinned) {
        root.style.removeProperty('--hscroll-height')
        track.style.transform = ''
        return
      }
      const distance = Math.max(0, track.scrollWidth - window.innerWidth + window.innerWidth * 0.1)
      root.style.setProperty('--hscroll-height', `${window.innerHeight + distance}px`)
      root.dataset.distance = String(distance)
    })
  }

  function frame() {
    frameQueued = false
    const y = window.scrollY
    const vh = window.innerHeight

    els.glassNav?.classList.toggle('is-glass', y > 60)
    if (reduce.matches) {
      return
    }

    velocity += (Math.abs(y - lastScroll) - velocity) * 0.2
    lastScroll = y

    els.parallax.forEach((layer) => {
      const speed = Number(layer.dataset.parallax) || 0
      layer.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`
    })

    els.marquees.forEach((marquee) => {
      marquee.getAnimations().forEach((animation) => {
        animation.playbackRate = 1 + Math.min(velocity, 60) * 0.08
      })
    })

    els.fills.forEach(({ root, words }) => {
      const rect = root.getBoundingClientRect()
      const progress = viewProgress(rect.top, rect.height, vh)
      words.forEach((word, index) => word.classList.toggle('is-on', index / words.length < progress))
    })

    els.hscroll.forEach(({ root, track }) => {
      if (!root.classList.contains('is-pinned')) {
        return
      }
      const rect = root.getBoundingClientRect()
      const progress = pinnedProgress(rect.top, rect.height, vh)
      track.style.transform = `translate3d(${(-progress * Number(root.dataset.distance || 0)).toFixed(1)}px, 0, 0)`
    })

    els.stackCards.forEach((card, index) => {
      const next = els.stackCards[index + 1]
      if (!next) {
        return
      }
      const progress = clamp(1 - (next.getBoundingClientRect().top - vh * 0.14) / (vh * 0.7))
      card.style.transform = `scale(${(1 - progress * 0.06).toFixed(4)})`
      card.style.filter = progress > 0 ? `brightness(${(1 - progress * 0.4).toFixed(3)})` : ''
    })

    els.revealImages.forEach((box) => {
      const rect = box.getBoundingClientRect()
      const progress = clamp((vh - rect.top) / (vh * 0.9))
      const inset = (1 - progress) * 10
      box.style.setProperty('--reveal-inset', `${inset.toFixed(2)}%`)
      box.style.setProperty('--reveal-scale', (1.12 - 0.12 * progress).toFixed(4))
    })

    if (velocity > 0.5) {
      queueFrame()
    }
  }

  function queueFrame() {
    if (!frameQueued) {
      frameQueued = true
      requestAnimationFrame(frame)
    }
  }

  /* Number counters run once, when they enter the viewport. */
  function observeCounters() {
    counterObserver?.disconnect()
    const counters = all('[data-count]')
    if (!counters.length || reduce.matches) {
      return
    }
    counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return
        }
        const el = entry.target as HTMLElement
        counterObserver?.unobserve(el)
        const finalText = el.textContent ?? ''
        const target = parseCounter(finalText)
        if (!target) {
          return
        }
        const startedAt = performance.now()
        const step = (now: number) => {
          const progress = Math.min(1, (now - startedAt) / 1400)
          el.textContent = progress < 1 ? formatCounter(target, progress) : finalText
          if (progress < 1) {
            requestAnimationFrame(step)
          }
        }
        requestAnimationFrame(step)
      })
    }, { threshold: 0.6 })
    counters.forEach(counter => counterObserver?.observe(counter))
  }

  /* Magnetic buttons and tilt cards: bound once per element, only with a mouse. */
  function bindPointerEffects() {
    if (!finePointer.matches || reduce.matches) {
      return
    }
    all('.button, [data-magnetic]').forEach((button) => {
      if (button.dataset.magneticBound) {
        return
      }
      button.dataset.magneticBound = '1'
      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect()
        const x = (event.clientX - rect.left - rect.width / 2) * 0.25
        const y = (event.clientY - rect.top - rect.height / 2) * 0.35
        button.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
      })
      button.addEventListener('pointerleave', () => {
        button.style.translate = ''
      })
    })
    all('[data-tilt]').forEach((card) => {
      if (card.dataset.tiltBound) {
        return
      }
      card.dataset.tiltBound = '1'
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width
        const y = (event.clientY - rect.top) / rect.height
        card.style.transform = `perspective(900px) rotateY(${((x - 0.5) * 10).toFixed(2)}deg) rotateX(${((0.5 - y) * 10).toFixed(2)}deg)`
        card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`)
        card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`)
      })
      card.addEventListener('pointerleave', () => {
        card.style.transform = ''
      })
    })
  }

  function onPointerMove(event: PointerEvent) {
    if (!finePointer.matches || reduce.matches) {
      return
    }
    els.spotlights.forEach((spot) => {
      const rect = spot.getBoundingClientRect()
      if (event.clientY < rect.top || event.clientY > rect.bottom) {
        return
      }
      spot.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
      spot.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    })
  }

  /* Page wipe: a green panel covers the screen, the page swaps, then the panel leaves. */
  const wipe = document.createElement('div')
  wipe.className = 'page-wipe'
  wipe.setAttribute('aria-hidden', 'true')
  document.body.appendChild(wipe)

  const router = useRouter()
  router.beforeEach((to, from) => {
    if (reduce.matches || to.path === from.path || !from.matched.length) {
      return
    }
    wipe.classList.remove('is-leaving')
    wipe.classList.add('is-covering')
    return new Promise<void>(resolve => setTimeout(resolve, 320))
  })

  nuxtApp.hook('page:finish', () => {
    if (ready) {
      collect()
    }
    if (wipe.classList.contains('is-covering')) {
      wipe.classList.replace('is-covering', 'is-leaving')
      setTimeout(() => wipe.classList.remove('is-leaving'), 520)
    }
  })

  const locale = useState('portfolio-locale')
  watch(locale, () => nextTick(() => ready && collect()))

  window.addEventListener('scroll', queueFrame, { passive: true })
  window.addEventListener('resize', () => {
    layoutPinned()
    queueFrame()
  }, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  ;[reduce, finePointer, wide].forEach(query => query.addEventListener('change', () => ready && collect()))

  /* The first scan waits for an idle moment, so it never competes with hydration and LCP. */
  function whenIdle(task: () => void) {
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(task, { timeout: 1500 })
      return
    }
    setTimeout(task, 200)
  }

  let ready = false
  nuxtApp.hook('app:mounted', () => whenIdle(() => {
    ready = true
    document.documentElement.classList.add('motion-ready')
    collect()
  }))
})
