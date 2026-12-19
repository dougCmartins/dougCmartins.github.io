<template>
  <section v-if="job" class="case-page" aria-labelledby="case-title">
    <div class="content-width case-page__inner">
      <NuxtLink class="back-link" to="/#experience">
        <span aria-hidden="true">←</span> {{ copy.nav.experience }}
      </NuxtLink>

      <header class="case-header">
        <CompanyIcon :company="job.id" />
        <p class="code-label">
          <span class="code-label__mark">/*</span> {{ job.period }} <span class="code-label__mark">*/</span>
        </p>
        <h1 id="case-title" class="case-title">{{ job.company }}</h1>
        <p class="case-role">{{ job.role }} · {{ job.domain }}</p>
        <p class="case-lede">{{ job.challenge }}</p>
        <ul class="tech-row">
          <li v-for="item in job.stack" :key="item" class="tech-tag">{{ item }}</li>
        </ul>
      </header>

      <p v-if="impactLine" class="impact-box">
        <span class="text-muted">//</span> {{ impactLine }}
      </p>

      <p class="code-divider">
        <span class="text-primary">//</span>
        <span>{{ copy.experience.impactLabel }}</span>
        <span class="code-divider__line" aria-hidden="true" />
      </p>

      <ul class="result-list bento" :aria-label="copy.experience.impactLabel">
        <li
          v-for="(story, index) in job.stories"
          :key="story.id"
          class="result-item bento-card reveal"
          :class="`bento-span-${resultSpans[index]}`"
        >
          <p v-if="story.before" class="bento__kicker">{{ story.before }} → {{ story.after }}</p>
          <p v-else-if="story.value" class="bento__kicker">{{ story.value }} {{ story.unit }}</p>
          <p v-else class="bento__kicker">→ {{ String(index + 1).padStart(2, '0') }}</p>
          <h3 v-if="story.title" class="bento__title">{{ story.title }}</h3>
          <p class="result-item__detail">{{ story.detail }}</p>
        </li>
      </ul>

      <figure class="case-shot" data-reveal-image>
        <img
          :src="job.shot"
          :srcset="`${job.shotSmall} 640w, ${job.shot} 1024w`"
          sizes="(max-width: 940px) 100vw, 900px"
          width="1024"
          height="498"
          :alt="job.shotAlt"
          loading="lazy"
          decoding="async"
        >
        <figcaption>
          <span class="text-primary">//</span> {{ job.host }}
        </figcaption>
      </figure>

      <div class="case-actions">
        <a class="button button--primary" :href="job.site" target="_blank" rel="noreferrer">
          {{ job.siteLabel }}
          <ButtonArrow />
        </a>
        <a class="button button--ghost" :href="job.linkedin" target="_blank" rel="noreferrer">
          {{ job.linkedinLabel }}
          <ButtonArrow />
        </a>
      </div>

      <NuxtLink v-if="upcoming" class="next-case bento-card" :to="`/experience/${upcoming.id}`">
        <span class="bento__kicker">{{ upcoming.period }}</span>
        <span class="bento__title next-case__name">{{ upcoming.company }} <span aria-hidden="true">→</span></span>
        <span class="next-case__label">{{ upcoming.role }} · {{ upcoming.domain }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { bentoSpans, findJob, jobHighlights, nextJob } from '~/utils/experience'

const route = useRoute()
const { copy } = usePortfolioLocale()
const siteUrl = useRuntimeConfig().public.siteUrl

const jobId = computed(() => String(route.params.id))
const job = computed(() => findJob(copy.value.experience.jobs, jobId.value))
const upcoming = computed(() => nextJob(copy.value.experience.jobs, jobId.value))
const resultSpans = computed(() => bentoSpans(job.value?.stories.length ?? 0))

const impactLine = computed(() => (job.value ? jobHighlights(job.value, Number.POSITIVE_INFINITY) : [])
  .map(item => [item.value, item.label].filter(Boolean).join(' '))
  .join(' · '))

if (!job.value) {
  throw createError({ statusCode: 404, statusMessage: 'Experience not found', fatal: true })
}

useHead(() => ({
  title: `${job.value?.company} — ${copy.value.hero.name}`,
  meta: [
    { key: 'description', name: 'description', content: job.value?.challenge },
    { key: 'og:title', property: 'og:title', content: `${job.value?.company} — ${copy.value.hero.name}` },
    { key: 'og:description', property: 'og:description', content: job.value?.challenge },
    { key: 'og:url', property: 'og:url', content: `${siteUrl}/experience/${jobId.value}` },
  ],
  link: [
    { key: 'canonical', rel: 'canonical', href: `${siteUrl}/experience/${jobId.value}` },
  ],
}))
</script>
