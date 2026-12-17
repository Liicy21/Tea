<script setup lang="ts">
withDefaults(defineProps<{
  image: string
  alt: string
  kicker: string
  description: string
  caption: string
  compact?: boolean
}>(), { compact: false })
</script>

<template>
  <section class="page-visual" :class="{ 'page-visual--compact': compact }">
    <img :src="image" :alt="alt" />
    <div class="page-visual-shade"></div>
    <div class="page-visual-copy">
      <span class="kicker">{{ kicker }}</span>
      <h1><slot name="title" /></h1>
      <p>{{ description }}</p>
      <slot name="extra" />
    </div>
    <span class="page-visual-caption">{{ caption }}</span>
  </section>
</template>
