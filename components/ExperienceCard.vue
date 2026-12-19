<template>
  <NuxtLink class="experience-card" :class="{ 'is-current': current }" :to="`/experience/${job.id}`" data-tilt>
    <span class="experience-card__glare" aria-hidden="true" />
    <div class="experience-card__top">
      <span class="experience-card__index">{{ position }}</span>
      <span class="experience-card__period">{{ job.period }}</span>
    </div>
    <!-- Same hexagon frame and green-to-orange border as the hero portrait -->
    <div class="experience-card__media">
      <img
        :src="job.shotSmall"
        :srcset="`${job.shotSmall} 640w, ${job.shot} 1024w`"
        sizes="(max-width: 900px) 82vw, 440px"
        width="640"
        height="311"
        :alt="job.shotAlt"
        loading="lazy"
        decoding="async"
      >
    </div>
    <div class="experience-card__body">
      <div class="experience-card__head">
        <CompanyIcon :company="job.id" />
        <h3 class="experience-card__company">{{ job.company }}</h3>
        <span class="experience-card__arrow" aria-hidden="true">→</span>
      </div>
      <p class="experience-card__role">{{ job.role }} · {{ job.domain }}</p>
      <p class="experience-card__challenge">{{ job.challenge }}</p>
      <ul class="tech-row" aria-hidden="true">
        <li v-for="item in job.stack" :key="item" class="tech-tag">{{ item }}</li>
      </ul>
      <div class="experience-card__footer">
        <p v-if="highlights.length" class="experience-card__metrics">
          <span v-for="item in highlights" :key="item.value">
            <strong>{{ item.value }}</strong> {{ item.label }}
          </span>
        </p>
        <span class="experience-card__cta">
          <span class="text-muted">//</span> {{ readMore }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { jobHighlights } from '~/utils/experience'
import type { PortfolioCopy } from '~/utils/portfolio-copy'

const props = defineProps<{
  job: PortfolioCopy['experience']['jobs'][number]
  readMore: string
  index: number
  total: number
}>()

const highlights = computed(() => jobHighlights(props.job))
const current = computed(() => props.index === 0)
const position = computed(() => `${String(props.index + 1).padStart(2, '0')} / ${String(props.total).padStart(2, '0')}`)
</script>
