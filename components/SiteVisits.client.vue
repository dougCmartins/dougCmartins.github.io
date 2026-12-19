<template>
  <p v-if="code" class="site-visits">
    <span>{{ copy.visits.label }}</span>
    <strong class="site-visits__value" aria-live="polite">{{ total }}</strong>
    <a class="link-underline" :href="`https://${code}.goatcounter.com`" target="_blank" rel="noreferrer">{{ copy.visits.dashboard }}</a>
  </p>
</template>

<script setup lang="ts">
/* Total from GoatCounter's public counter (needs "Allow adding visitor counts" in its settings). */
const { copy } = usePortfolioLocale()
const code = useRuntimeConfig().public.goatcounterCode
const total = ref('—')

onMounted(async () => {
  if (!code) {
    return
  }
  try {
    const response = await fetch(`https://${code}.goatcounter.com/counter/TOTAL.json`)
    if (response.ok) {
      const data = await response.json() as { count?: string }
      total.value = data.count?.trim() || '—'
    }
  }
  catch {
    total.value = '—'
  }
})
</script>

<style scoped>
.site-visits {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin: 4px 0 0;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

.site-visits__value {
  color: var(--color-primary-text);
}

.site-visits a {
  color: var(--color-text);
}
</style>
