<template>
  <section id="about" class="band" aria-labelledby="about-title">
    <div class="content-width">
      <SectionHeading :label="copy.about.label" :title="copy.about.title.join(' ')" title-id="about-title" />
      <!-- Layer 03 · typography: the words light up as the paragraph scrolls by -->
      <p class="text-fill" data-text-fill>
        <template v-for="(word, index) in fillWords" :key="`${index}-${word}`">
          <span class="fill-word">{{ word }}</span>{{ ' ' }}
        </template>
      </p>
      <div class="about-detail reveal">
        <p v-for="paragraph in otherParagraphs" :key="paragraph" class="body">{{ paragraph }}</p>
        <ul class="tech-row">
          <li v-for="item in copy.about.focus" :key="item" class="focus-tag">{{ item }}</li>
        </ul>
      </div>
      <!-- Layer 05 · motion: number counters -->
      <dl class="stats">
        <div v-for="item in copy.about.stats" :key="item.label" class="stats__item">
          <dt class="stats__label">{{ item.label }}</dt>
          <dd class="stats__value" data-count>{{ item.value }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <!-- Layer 05 · motion: horizontal scroll with tilt cards -->
  <section id="experience" class="hscroll" aria-labelledby="experience-title">
    <div class="content-width">
      <SectionHeading
        :label="copy.experience.label"
        :title="copy.experience.title"
        title-id="experience-title"
      />
    </div>
    <div class="hscroll__frame">
      <button
        type="button"
        class="hscroll__nav hscroll__nav--prev"
        :aria-label="copy.experience.previous"
        aria-controls="experience-track"
        :disabled="atStart"
        @click="scrollExperience(-1)"
      >
        <span aria-hidden="true">←</span>
      </button>
      <div id="experience-track" ref="experienceTrack" class="hscroll__track" @scroll.passive="updateEdges">
        <p class="hscroll__intro lede">{{ copy.experience.intro.join(' ') }}</p>
        <ExperienceCard
          v-for="(job, index) in copy.experience.jobs"
          :key="job.id"
          :job="job"
          :index="index"
          :total="copy.experience.jobs.length"
          :read-more="copy.experience.readMore"
        />
      </div>
      <button
        type="button"
        class="hscroll__nav hscroll__nav--next"
        :aria-label="copy.experience.next"
        aria-controls="experience-track"
        :disabled="atEnd"
        @click="scrollExperience(1)"
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  </section>

  <!-- Layer 05 · motion: sticky cards that stack while scrolling -->
  <section id="testimonials" class="band" aria-labelledby="testimonials-title">
    <div class="content-width">
      <SectionHeading
        :label="copy.testimonials.label"
        :title="copy.testimonials.title"
        title-id="testimonials-title"
        :intro="copy.testimonials.intro"
      />
      <div class="stack-cards">
        <article
          v-for="(item, index) in testimonials"
          :key="item.id"
          class="stack-card"
          :class="`stack-card--${index % 4}`"
          data-stack-card
        >
          <span class="stack-card__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <p class="stack-card__quote">
            <span class="quote" aria-hidden="true">“</span>{{ item.quote }}
          </p>
          <footer class="testimonial__footer">
            <span class="avatar">
              <img v-if="item.photo" :src="item.photo" width="50" height="50" alt="" loading="lazy">
              <template v-else>{{ item.monogram }}</template>
            </span>
            <div>
              <p class="client-name">{{ item.name }}</p>
              <p class="client-role">{{ item.role }}</p>
            </div>
          </footer>
        </article>
      </div>
    </div>
  </section>

  <!-- Layer 02 · grid: bento -->
  <section id="stack" class="band" aria-labelledby="stack-title">
    <div class="content-width">
      <SectionHeading
        :label="copy.stack.label"
        :title="copy.stack.title"
        title-id="stack-title"
        :intro="copy.stack.intro.join(' ')"
      />
    </div>
    <!-- Layer 03 · typography: what I master in solid, what I have shipped with in outline -->
    <div class="stack-marquees">
      <StackMarquee :label="copy.stack.coreLabel" :items="stackMastery.core" />
      <div class="content-width worked-stack">
        <p class="worked-stack__label"><span class="text-primary">//</span> {{ copy.stack.workedLabel }}</p>
        <ul class="tech-row" :aria-label="copy.stack.workedLabel">
          <li v-for="item in stackMastery.worked" :key="item" class="tech-tag">{{ item }}</li>
        </ul>
      </div>
    </div>
    <div class="content-width">
      <div class="bento">
        <div
          v-for="(group, index) in stackGroups"
          :key="group.name"
          class="bento__box reveal"
          :class="{ 'bento__box--wide': index === 0, 'bento__box--full': index === stackGroups.length - 1 }"
        >
          <p class="bento__kicker">{{ String(index + 1).padStart(2, '0') }} / {{ String(stackGroups.length).padStart(2, '0') }}</p>
          <h3 class="bento__title">{{ group.name }}</h3>
          <ul class="tech-row">
            <li v-for="item in group.items" :key="item" class="tech-tag">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="education" class="band" aria-labelledby="education-title">
    <div class="content-width">
      <SectionHeading :label="copy.education.label" :title="copy.education.title" title-id="education-title" />
      <div class="bento">
        <div class="bento__box reveal">
          <p class="bento__kicker">{{ copy.education.academicLabel }}</p>
          <ul class="study-list">
            <li v-for="study in copy.education.academic" :key="study.id">
              <h3 class="bento__title">{{ study.title }}</h3>
              <p v-for="line in study.lines" :key="line" class="body">{{ line }}</p>
            </li>
          </ul>
        </div>
        <div class="bento__box bento__box--wide reveal">
          <p class="bento__kicker">{{ copy.education.continuingLabel }}</p>
          <ul class="study-list">
            <li v-for="study in copy.education.continuing" :key="study.id">
              <h3 class="bento__title">{{ study.title }}</h3>
              <p v-for="line in study.lines" :key="line" class="body">{{ line }}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Layer 01 · background: liquid blobs behind the call to action -->
  <section id="contact" class="band contact bg-grid" aria-labelledby="contact-title">
    <svg class="contact__filter" width="0" height="0" aria-hidden="true">
      <filter id="goo">
        <feGaussianBlur in="SourceGraphic" stdDeviation="18" />
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
      </filter>
    </svg>
    <div class="blobs" aria-hidden="true">
      <i v-for="blob in 5" :key="blob" :class="`blob blob--${blob}`" />
    </div>
    <div class="content-width contact-inner reveal">
      <p class="code-label">
        <span class="code-label__mark">/*</span> {{ copy.contactSection.label }} <span class="code-label__mark">*/</span>
      </p>
      <h2 id="contact-title" class="contact-title">{{ copy.contactSection.title.join(' ') }}</h2>
      <p class="lede">{{ copy.contactSection.summary }}</p>
      <a class="button button--primary button--lg" :href="`mailto:${contact.email}`">
        {{ copy.contactSection.action }}
        <ButtonArrow />
      </a>
      <div class="contact-links">
        <a class="link-underline" :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        <a class="link-underline" :href="`tel:${contact.phone}`">{{ contact.phoneLabel }}</a>
        <a class="link-underline" :href="contact.github" target="_blank" rel="noreferrer">{{ copy.hero.github }}</a>
        <a class="link-underline" :href="contact.linkedin" target="_blank" rel="noreferrer">{{ copy.hero.linkedin }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { contact, stackGroupItems, stackMastery, testimonials } from '~/utils/portfolio'
import { splitWords } from '~/utils/motion'

const { copy } = usePortfolioLocale()

/* Experience row: the side buttons move one card at a time */
const experienceTrack = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function updateEdges() {
  const track = experienceTrack.value
  if (!track) {
    return
  }
  atStart.value = track.scrollLeft <= 4
  atEnd.value = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
}

function scrollExperience(direction: 1 | -1) {
  const track = experienceTrack.value
  const card = track?.querySelector<HTMLElement>('.experience-card')
  if (!track || !card) {
    return
  }
  const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(updateEdges)

const fillWords = computed(() => splitWords(copy.value.about.paragraphs[0] ?? ''))
const otherParagraphs = computed(() => copy.value.about.paragraphs.slice(1))

const stackGroups = computed(() => copy.value.stack.groups.map((name, index) => {
  const items = [...(stackGroupItems[index] ?? [])]
  const isPractices = index === stackGroupItems.length - 1
  if (!isPractices) {
    return { name, items }
  }

  const observabilityAt = items.indexOf('New Relic')
  if (observabilityAt >= 0) {
    items.splice(observabilityAt, 0, copy.value.stack.observability)
  }

  return {
    name,
    items: [...items, ...copy.value.stack.aiTools],
  }
}))
</script>
