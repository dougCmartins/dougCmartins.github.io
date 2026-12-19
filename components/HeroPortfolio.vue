<template>
  <section class="hero" data-spotlight aria-labelledby="hero-name">
    <!-- Layer 01 · background: green glow over the site particles -->
    <div class="hero__layer hero__glow" data-parallax="0.15" aria-hidden="true" />
    <!-- Layer 02 · grid -->
    <div class="hero__layer hero__grid bg-grid" data-parallax="0.3" aria-hidden="true" />
    <!-- Layer 04 · media: geometric flakes falling at two depths -->
    <div class="hero__layer" data-parallax="0.45" aria-hidden="true">
      <span v-for="flake in farFlakes" :key="flake.id" class="flake" :style="flakeStyle(flake)" />
    </div>
    <div class="hero__layer" data-parallax="0.8" aria-hidden="true">
      <span v-for="flake in nearFlakes" :key="flake.id" class="flake flake--near" :style="flakeStyle(flake)" />
    </div>
    <div class="hero__spot" aria-hidden="true" />

    <div class="content-width hero-grid">
      <div class="hero-copy">
        <p class="code-label">
          <span class="code-label__mark">/*</span>
          <span class="status-dot" aria-hidden="true" />
          {{ copy.hero.availability }}
          <span class="code-label__mark">*/</span>
        </p>
        <!-- Layer 03 · typography: split text -->
        <h1 id="hero-name" class="hero-title" :aria-label="`${copy.hero.name} — ${copy.hero.role}`">
          <span class="hero-title__name split" aria-hidden="true">
            <template v-for="(word, index) in nameWords" :key="word.key">
              <span class="split__word">
                <span v-for="item in word.chars" :key="item.key" class="split__char">
                  <i :style="{ animationDelay: `${item.delay}s` }">{{ item.char }}</i>
                </span>
              </span>
              <template v-if="index < nameWords.length - 1">{{ ' ' }}</template>
            </template>
          </span>
          <span class="hero-title__role" aria-hidden="true">
            <span class="metal">{{ copy.hero.role }}</span><span class="typing-cursor" />
          </span>
        </h1>
        <p class="hero-location">
          <span class="text-primary">//</span> {{ copy.hero.location }}
        </p>
        <div class="actions">
          <a class="button button--primary button--lg" :href="contact.github" target="_blank" rel="noreferrer">
            {{ copy.hero.viewProjects }}
            <ButtonArrow />
          </a>
          <a class="button button--ghost" :href="cvFile.href" :download="cvFile.downloadName">
            {{ copy.hero.downloadCv }}
            <ButtonArrow />
          </a>
          <a class="button button--ghost" :href="contact.linkedin" target="_blank" rel="noreferrer">
            {{ copy.hero.linkedin }}
            <ButtonArrow />
          </a>
        </div>
        <div class="hero-summary">
          <p v-for="paragraph in copy.hero.summary" :key="paragraph" class="body">{{ paragraph }}</p>
        </div>
      </div>
      <!-- Gold medal: the photo flips to a gold shield on hover and back on leave -->
      <div class="portrait">
        <div class="medal">
          <div class="medal__face medal__face--front">
            <picture>
              <source
                media="(max-width: 700px)"
                type="image/avif"
                srcset="/images/douglas-c-martins-640.avif"
              >
              <source
                media="(max-width: 700px)"
                type="image/webp"
                srcset="/images/douglas-c-martins-640.webp"
              >
              <img
                src="/images/douglas-c-martins.jpg"
                width="320"
                height="320"
                fetchpriority="high"
                :alt="copy.hero.portraitAlt"
              >
            </picture>
          </div>
          <div class="medal__face medal__face--back" aria-hidden="true">
            <svg class="medal__shield" viewBox="0 0 120 140" focusable="false">
              <defs>
                <linearGradient id="shield-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#fff3c4" />
                  <stop offset="0.35" stop-color="#e9bf55" />
                  <stop offset="0.7" stop-color="#a8761c" />
                  <stop offset="1" stop-color="#f6d77c" />
                </linearGradient>
              </defs>
              <path d="M60 4 112 22v40c0 34-22 60-52 74C30 122 8 96 8 62V22Z" fill="url(#shield-gold)" stroke="#6e4c0f" stroke-width="2.5" />
              <path d="M60 16 100 30v32c0 27-17 48-40 60-23-12-40-33-40-60V30Z" fill="none" stroke="#7a5512" stroke-opacity="0.55" stroke-width="2" />
              <text x="60" y="80" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="30" font-weight="700" fill="#5c3f0a">DCM</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
    <a class="hero__scroll" href="#stack-marquee" tabindex="-1" aria-hidden="true">{{ copy.hero.scrollHint }} ↓</a>
  </section>

  <!-- Layer 03 · typography: marquee with the stack; speeds up with the scroll -->
  <div id="stack-marquee" class="marquee" aria-hidden="true">
    <div class="marquee__row" data-marquee>
      <span v-for="(item, index) in marqueeItems" :key="`${item}-${index}`">{{ item }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { contact, currentStack, cvFile } from '~/utils/portfolio'
import { buildFlakes, splitText, type Flake } from '~/utils/motion'

const { copy } = usePortfolioLocale()

const nameWords = computed(() => splitText(copy.value.hero.name))
const flakes = buildFlakes(18)
const farFlakes = flakes.filter(flake => flake.depth === 'far')
const nearFlakes = flakes.filter(flake => flake.depth === 'near')

const marqueeItems = computed(() => {
  const items = [...currentStack, ...copy.value.stack.aiTools.filter(tool => !currentStack.includes(tool as never))]
  return [...items, ...items]
})

function flakeStyle(flake: Flake) {
  return {
    /* Flakes stay on the portrait side, away from the text column */
    left: `${52 + flake.left * 0.48}%`,
    width: `${flake.size}px`,
    height: `${Math.round(flake.size * 0.87)}px`,
    animationDuration: `${flake.duration}s`,
    animationDelay: `${flake.delay}s`,
    '--flake-rotate': `${flake.rotate}deg`,
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: calc(100svh - 64px);
  padding: 96px 0 120px;
  overflow: hidden;
  border-bottom: 1px solid var(--color-line);
}

.hero__layer {
  position: absolute;
  inset: -10% 0;
  pointer-events: none;
  will-change: transform;
}

.hero__glow {
  background:
    radial-gradient(circle at 78% 30%, rgba(63, 142, 0, 0.28), transparent 42%),
    radial-gradient(circle at 12% 88%, rgba(98, 186, 27, 0.12), transparent 40%),
    radial-gradient(circle at 92% 92%, rgba(255, 162, 23, 0.06), transparent 30%);
}

.hero__grid {
  opacity: 0.55;
  -webkit-mask-image: radial-gradient(ellipse at 60% 40%, #000 30%, transparent 78%);
  mask-image: radial-gradient(ellipse at 60% 40%, #000 30%, transparent 78%);
}

.flake {
  position: absolute;
  top: 0;
  background: linear-gradient(120deg, #4b5148, #d9e3d2 45%, #5d6658 60%, #c6d4bd);
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
  opacity: 0.45;
  animation: flake-fall linear infinite;
}

.flake--near {
  opacity: 0.7;
  filter: drop-shadow(0 0 18px rgba(98, 186, 27, 0.35));
}

@keyframes flake-fall {
  from {
    transform: translate3d(0, -15vh, 0) rotate(var(--flake-rotate));
  }

  to {
    transform: translate3d(-40px, 120vh, 0) rotate(calc(var(--flake-rotate) + 220deg));
  }
}

/* Layer 01 · background: spotlight that follows the mouse */
.hero__spot {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(420px circle at var(--spot-x, 70%) var(--spot-y, 35%), rgba(255, 255, 255, 0.07), transparent 60%);
}

.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 56px;
  align-items: center;
}

.hero-title {
  margin: 22px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-text);
}

.hero-title__name {
  display: block;
  font-size: clamp(44px, 7vw, 92px);
  line-height: 0.95;
  letter-spacing: -0.045em;
}

.split__word {
  display: inline-block;
  white-space: nowrap;
}

.split__char {
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.06em;
  vertical-align: bottom;
}

.split__char i {
  display: inline-block;
  font-style: normal;
  animation: split-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes split-in {
  from {
    transform: translateY(105%);
  }

  to {
    transform: none;
  }
}

.hero-title__role {
  display: block;
  margin-top: 18px;
  font-size: clamp(20px, 2.2vw, 28px);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.metal {
  background: linear-gradient(120deg, #62ba1b, #e3f5d4 45%, #3f8e00 62%, #a6e07a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-location {
  margin: 18px 0 0;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

.hero-summary {
  display: grid;
  gap: 12px;
  max-width: 64ch;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--color-line);
}

.hero-summary .body {
  color: var(--color-text-body);
  font-size: 16px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-top: 28px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary-border);
  box-shadow: 0 0 10px var(--color-primary-border);
}

/* Portrait inside the same geometric hexagon used by the cards */
.portrait {
  --hexagon: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
  --gold: linear-gradient(135deg, #8a6418, #f6d77c 28%, #b9862a 52%, #fff1bf 68%, #9a6f1e);

  position: relative;
  width: 300px;
  aspect-ratio: 1 / 0.9;
  justify-self: end;
  perspective: 900px;
}

.medal {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 900ms cubic-bezier(0.34, 1.4, 0.5, 1);
}

.portrait:hover .medal {
  transform: rotateY(180deg);
}

.medal__face {
  position: absolute;
  inset: 0;
  padding: 4px;
  background: var(--gold);
  clip-path: var(--hexagon);
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}

/* Light sweep across the gold rim and the photo */
.medal__face--front::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 35%, rgba(255, 236, 170, 0.35) 50%, transparent 65%);
  background-size: 250% 100%;
  background-position: 100% 0;
  content: '';
  pointer-events: none;
  transition: background-position 900ms ease;
}

.portrait:hover .medal__face--front::after {
  background-position: 0 0;
}

.medal__face--back {
  display: grid;
  place-items: center;
  padding: 0;
  background:
    radial-gradient(circle at 35% 30%, #fff4c8, transparent 45%),
    var(--gold);
  transform: rotateY(180deg);
}

.medal__shield {
  width: 46%;
  height: auto;
  filter: drop-shadow(0 6px 10px rgba(70, 45, 5, 0.45));
}

@media (prefers-reduced-motion: reduce) {
  .medal,
  .medal__face--front::after {
    transition: none;
  }
}

.portrait picture,
.portrait img {
  display: block;
  width: 100%;
  height: 100%;
}

.portrait picture {
  overflow: hidden;
  clip-path: var(--hexagon);
}

.portrait img {
  object-fit: cover;
  object-position: center 22%;
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}

.hero__scroll {
  position: absolute;
  bottom: 28px;
  left: 50%;
  z-index: 2;
  transform: translateX(-50%);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
}

.marquee {
  position: relative;
  z-index: 1;
  overflow: hidden;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-line);
  background: rgba(17, 17, 17, 0.85);
}

.marquee__row {
  display: flex;
  gap: 48px;
  width: max-content;
  font-family: var(--font-display);
  font-size: clamp(20px, 2.6vw, 32px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  white-space: nowrap;
  animation: marquee 40s linear infinite;
}

.marquee__row span:nth-child(even) {
  color: transparent;
  -webkit-text-stroke: 1px var(--color-primary-border);
}

@keyframes marquee {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@media (max-width: 760px) {
  .hero {
    min-height: 0;
    padding: 48px 0 88px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .flake {
    opacity: 0.25;
  }

  .portrait {
    order: -1;
    width: 180px;
    justify-self: start;
  }
}
</style>
