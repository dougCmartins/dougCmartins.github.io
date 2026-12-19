<template>
  <footer class="site-footer">
    <div class="content-width footer-inner">
      <NuxtLink class="brand-footer" to="/">DCMARTINS.CO</NuxtLink>
      <span>{{ copy.footer.rights }}</span>
      <VisitCounter />
      <NuxtLink class="link-underline" to="/#top">{{ copy.footer.backToTop }}</NuxtLink>
    </div>
    <!-- Core Web Vitals of this visit, measured in the visitor's browser -->
    <div class="content-width">
      <PageVitals />
      <SiteVisits />
    </div>
  </footer>
</template>

<script setup lang="ts">
const { copy } = usePortfolioLocale()
</script>
