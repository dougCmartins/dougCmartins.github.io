<template>
  <!-- Minimal line icon for each company, inside the same hexagon used across the site -->
  <svg class="company-icon" viewBox="0 0 84 84" aria-hidden="true">
    <polygon class="company-icon__hex" points="42,4 75,23 75,61 42,80 9,61 9,23" />
    <path class="company-icon__glyph" :d="glyph" />
  </svg>
</template>

<script setup lang="ts">
const props = defineProps<{ company: string }>()

/* One glyph per business domain: web hosting, payments, e-commerce, help desk, software house. */
const glyphs: Record<string, string> = {
  locaweb: 'M27 50a9 9 0 0 1 1-18 13 13 0 0 1 25-3 10 10 0 0 1 3 21zM34 57h16M42 50v7',
  greenn: 'M24 32h36v22H24zM24 39h36M30 48h8',
  tray: 'M22 28h6l5 21h22l5-15H31M33 58a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M51 58a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
  desk360: 'M26 46v-4a16 16 0 0 1 32 0v4M26 46h6v10h-6zM52 46h6v10h-6zM58 56c0 4-6 6-12 6',
  cuca: 'M34 32l-10 10 10 10M50 32l10 10-10 10M45 28l-6 28',
}

const glyph = computed(() => glyphs[props.company] ?? glyphs.cuca)
</script>

<style scoped>
.company-icon {
  flex: none;
  width: var(--icon-size, 84px);
  height: var(--icon-size, 84px);
}

.company-icon__hex {
  fill: none;
  stroke: var(--color-primary-border);
  stroke-width: 1.5;
}

.company-icon__glyph {
  fill: none;
  stroke: var(--color-text);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
