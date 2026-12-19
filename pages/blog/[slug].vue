<template>
  <article v-if="post" class="blog-page" aria-labelledby="post-title">
    <div class="content-width blog-article">
      <NuxtLink class="back-link" to="/blog">
        <span aria-hidden="true">←</span> {{ copy.blog.back }}
      </NuxtLink>

      <header class="blog-article__header">
        <BlogPostMeta :date="post.date" :minutes="post.readingMinutes" />
        <h1 id="post-title" class="blog-article__title">{{ post.title }}</h1>
        <ul class="tech-row">
          <li v-for="tag in post.tags" :key="tag" class="tech-tag">#{{ tag }}</li>
        </ul>
      </header>

      <!-- Same blocks as "Sobre" on the home: scroll text fill and counter cards -->
      <p class="text-fill blog-article__lede" data-text-fill>
        <template v-for="(word, index) in excerptWords" :key="`${index}-${word}`">
          <span class="fill-word">{{ word }}</span>{{ ' ' }}
        </template>
      </p>
      <dl class="stats blog-article__stats">
        <div v-for="item in stats" :key="item.label" class="stats__item">
          <dt class="stats__label">{{ item.label }}</dt>
          <dd class="stats__value" data-count>{{ item.value }}</dd>
        </div>
      </dl>

      <section v-for="(section, index) in post.sections" :key="index" class="article-section">
        <p class="code-divider">
          <span class="text-primary">{{ String(index + 1).padStart(2, '0') }}</span>
          <span>{{ section.label || copy.blog.articleLabel }}</span>
          <span class="code-divider__line" aria-hidden="true" />
        </p>
        <h2 class="article-heading">{{ section.heading }}</h2>
        <BlogArticleBlock v-for="(block, blockIndex) in section.blocks" :key="blockIndex" :block="block" />
      </section>

      <div v-if="post.linkedinUrl" class="case-actions">
        <a class="button button--ghost" :href="post.linkedinUrl" target="_blank" rel="noreferrer">
          {{ copy.blog.viewOnLinkedin }}
          <ButtonArrow />
        </a>
      </div>

      <NuxtLink v-if="upcoming" class="next-case bento-card" :to="`/blog/${upcoming.slug}`">
        <span class="bento__kicker">{{ copy.blog.nextLabel }}</span>
        <span class="bento__title next-case__name">{{ upcoming.title }} <span aria-hidden="true">→</span></span>
      </NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { BlogPostPage } from '~/types/blog'
import { articleStats } from '~/utils/blog'
import { splitWords } from '~/utils/motion'

const route = useRoute()
const { copy } = usePortfolioLocale()
const siteUrl = useRuntimeConfig().public.siteUrl

const slug = computed(() => String(route.params.slug))
const { data: page } = await useFetch<BlogPostPage>(() => `/api/blog/posts/${slug.value}.json`)
const post = computed(() => page.value?.data)
const upcoming = computed(() => page.value?.meta.next)
const excerptWords = computed(() => splitWords(post.value?.excerpt ?? ''))
const stats = computed(() => post.value ? articleStats(post.value, copy.value.blog.stats) : [])

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

useHead(() => ({
  title: `${post.value?.title} — ${copy.value.hero.name}`,
  meta: [
    { key: 'description', name: 'description', content: post.value?.excerpt },
    { key: 'og:type', property: 'og:type', content: 'article' },
    { key: 'og:title', property: 'og:title', content: post.value?.title },
    { key: 'og:description', property: 'og:description', content: post.value?.excerpt },
    { key: 'og:url', property: 'og:url', content: `${siteUrl}/blog/${slug.value}` },
  ],
  link: [
    { key: 'canonical', rel: 'canonical', href: `${siteUrl}/blog/${slug.value}` },
  ],
}))
</script>
