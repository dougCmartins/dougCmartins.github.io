<template>
  <div class="stack-marquee" :class="`stack-marquee--${variant}`">
    <p class="stack-marquee__label"><span class="text-primary">//</span> {{ label }}</p>
    <ul class="sr-only" :aria-label="label">
      <li v-for="item in items" :key="item">{{ item }}</li>
    </ul>
    <div class="stack-marquee__viewport" aria-hidden="true">
      <div class="stack-marquee__row" :class="{ 'is-reverse': reverse }" data-marquee>
        <span v-for="(item, index) in [...items, ...items]" :key="`${item}-${index}`">{{ item }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  items: readonly string[]
  variant: 'solid' | 'outline'
  reverse?: boolean
}>()
</script>

<style scoped>
.stack-marquee {
  display: grid;
  gap: 10px;
}

.stack-marquee__label {
  width: min(1160px, calc(100% - 40px));
  margin: 0 auto;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 13px;
}

.stack-marquee__viewport {
  overflow: hidden;
  padding: 14px 0;
  border-block: 1px solid var(--color-line);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.stack-marquee__row {
  display: flex;
  gap: 34px;
  width: max-content;
  font-family: var(--font-display);
  font-size: clamp(22px, 2.8vw, 36px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  white-space: nowrap;
  animation: stack-marquee 50s linear infinite;
}

.stack-marquee__row.is-reverse {
  animation-direction: reverse;
}

/* Solid = what I master; outline = what I have shipped with */
.stack-marquee--solid .stack-marquee__row {
  color: var(--color-text);
}

.stack-marquee--solid .stack-marquee__row span:nth-child(4n + 1) {
  color: var(--color-primary-text);
}

.stack-marquee--outline .stack-marquee__row {
  color: transparent;
  -webkit-text-stroke: 1px #6b7a63;
}

@keyframes stack-marquee {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}
</style>
