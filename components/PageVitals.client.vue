<template>
  <section class="page-vitals" :aria-label="copy.vitals.label">
    <p class="page-vitals__label">
      <span class="text-primary">//</span> {{ copy.vitals.label }}
    </p>
    <dl class="page-vitals__list">
      <div v-for="reading in readings" :key="reading.name" class="page-vitals__item" :class="reading.rating && `is-${reading.rating}`">
        <dt>{{ reading.name }}</dt>
        <dd>
          <span class="page-vitals__dot" aria-hidden="true" />
          {{ formatVital(reading.name, reading.value, locale) }}
          <span v-if="reading.rating" class="sr-only">({{ copy.vitals.ratings[reading.rating] }})</span>
        </dd>
      </div>
    </dl>
    <p class="page-vitals__hint">{{ copy.vitals.hint }}</p>
  </section>
</template>

<script setup lang="ts">
import type { MetricType } from 'web-vitals'
import { emptyReadings, formatVital, rateVital, type VitalName } from '~/utils/vitals'

const { copy, locale } = usePortfolioLocale()
const readings = ref(emptyReadings())

function record(metric: MetricType) {
  const name = metric.name as VitalName
  readings.value = readings.value.map(reading =>
    reading.name === name ? { name, value: metric.value, rating: rateVital(name, metric.value) } : reading,
  )
}

/* The library loads after an idle moment, so measuring never competes with the page it measures. */
onMounted(() => {
  const start = async () => {
    const { onCLS, onFCP, onINP, onLCP, onTTFB } = await import('web-vitals')
    const options = { reportAllChanges: true }
    onLCP(record, options)
    onINP(record, options)
    onCLS(record, options)
    onFCP(record, options)
    onTTFB(record, options)
  }
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => start(), { timeout: 3000 })
  }
  else {
    setTimeout(start, 1500)
  }
})
</script>

<style scoped>
.page-vitals {
  display: grid;
  gap: 10px;
  padding-block: 18px 6px;
  border-top: 1px solid var(--color-line);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

.page-vitals__label,
.page-vitals__hint {
  margin: 0;
}

.page-vitals__list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin: 0;
}

.page-vitals__item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.page-vitals__item dt {
  color: var(--color-text-muted);
}

.page-vitals__item dd {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
}

.page-vitals__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-line-strong);
}

.is-good .page-vitals__dot {
  background: #62ba1b;
}

.is-needs-improvement .page-vitals__dot {
  background: #ffa217;
}

.is-poor .page-vitals__dot {
  background: #ff4e42;
}

.page-vitals__hint {
  font-size: 12px;
  opacity: 0.8;
}
</style>
