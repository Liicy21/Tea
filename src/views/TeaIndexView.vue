<script setup lang="ts">
import { RouterLink } from 'vue-router'
import FavoriteButton from '../components/FavoriteButton.vue'
import PageVisual from '../components/PageVisual.vue'
import { useFavorites } from '../composables/useFavorites'
import { getTeaLabel, teaTypes } from '../data/teaKnowledge'

const { count } = useFavorites()
</script>

<template>
  <div class="page-view compact-page tea-index-page">
    <PageVisual
      image="/images/tea-green-v2.webp"
      alt="茶叶与茶器"
      kicker="TEA / 01"
      description="五类茶，不同的工艺与风味。点开看简单介绍、适合谁，以及推荐的冲泡参数。"
      caption="FIVE KINDS OF TEA"
    >
      <template #title>先选一类茶。</template>
      <template #extra><RouterLink to="/favorites" class="visual-favorites">茶知识收藏 <b>{{ count }}</b><span>→</span></RouterLink></template>
    </PageVisual>

    <section class="tea-list-section section-pad">
      <div class="tea-list">
        <div v-for="(tea, index) in teaTypes" :key="tea.id" class="tea-list-row">
          <RouterLink :to="`/tea/${tea.id}`" class="tea-list-item">
            <div class="tea-list-image"><img :src="tea.image" :alt="`${tea.name}氛围示意图`" /><span>0{{ index + 1 }}</span></div>
            <div class="tea-list-copy">
              <span class="category-en">{{ tea.en }}</span>
              <h2>{{ getTeaLabel(tea.id) }}</h2>
              <p>{{ tea.tagline }}</p>
              <small>{{ tea.features }}</small>
            </div>
            <span class="tea-list-arrow" aria-hidden="true">↗</span>
          </RouterLink>
          <FavoriteButton class="tea-list-favorite" :tea-id="tea.id" />
        </div>
      </div>
    </section>
  </div>
</template>
