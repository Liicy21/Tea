<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useFavorites } from '../composables/useFavorites'
import { getTeaLabel } from '../data/teaKnowledge'

const { favorites, count, removeFavorite } = useFavorites()
</script>

<template>
  <div class="page-view compact-page favorites-page">
    <div class="detail-back section-pad">
      <RouterLink to="/tea" class="back-link">← 全部茶叶</RouterLink>
      <span class="favorites-count">已收藏 {{ count }} 篇茶知识</span>
    </div>

    <section class="subpage-head section-pad">
      <div>
        <span class="kicker">TEA NOTES</span>
        <h1>茶知识收藏。</h1>
        <p>这里记录你喜欢的茶与冲泡要点，只保存在当前浏览器。收藏不等于加入茶篮，购买请到「门店品类」页操作。</p>
      </div>
    </section>

    <section class="favorites-section section-pad">
      <div v-if="!count" class="favorites-empty">
        <div class="empty-seal" aria-hidden="true">清<br />韵</div>
        <h2>还没有收藏的茶知识。</h2>
        <p>在茶叶列表或详情页点一下心形，记住喜欢的茶；要买茶请到「门店品类」页点「＋ 茶篮」。</p>
        <RouterLink to="/tea" class="button button-dark">去看茶叶 <span>↗</span></RouterLink>
        <RouterLink to="/products" class="button button-outline">去门店品类 <span>↗</span></RouterLink>
      </div>

      <div v-else class="favorites-list">
        <p class="favorites-tip">收藏仅作记录，不会进入茶篮。 <RouterLink to="/products">去门店品类选茶 <span>→</span></RouterLink></p>
        <article v-for="tea in favorites" :key="tea.id" class="favorite-item">
          <RouterLink :to="`/tea/${tea.id}`" class="favorite-main">
            <div class="favorite-image"><img :src="tea.image" :alt="`${tea.name}氛围示意图`" /></div>
            <div class="favorite-copy">
              <span class="category-en">{{ tea.en }}</span>
              <h2>{{ getTeaLabel(tea.id) }}</h2>
              <p>{{ tea.tagline }}</p>
            </div>
          </RouterLink>
          <button type="button" class="favorite-remove" @click="removeFavorite(tea.id)">取消收藏</button>
        </article>
      </div>
    </section>
  </div>
</template>
