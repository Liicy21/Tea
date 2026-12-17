<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import FavoriteButton from '../components/FavoriteButton.vue'
import { useFavorites } from '../composables/useFavorites'
import { brewSpecs } from '../data/brewing'
import { getTeaLabel, teaContentNote, teaTypes } from '../data/teaKnowledge'
import { copyText } from '../utils/clipboard'

const route = useRoute()
const router = useRouter()
const { count } = useFavorites()
const shareStatus = ref('')
let shareTimer: number | undefined

const tea = computed(() => teaTypes.find(item => item.id === route.params.id))
const spec = computed(() => brewSpecs.find(item => item.id === tea.value?.id))
const leafLabel = computed(() => {
  if (!spec.value) return ''
  return spec.value.leafMin === spec.value.leafMax ? `${spec.value.leafMin}g` : `${spec.value.leafMin}–${spec.value.leafMax}g`
})

const showShareStatus = (message: string) => {
  shareStatus.value = message
  if (shareTimer) window.clearTimeout(shareTimer)
  shareTimer = window.setTimeout(() => { shareStatus.value = '' }, 4000)
}

const shareTea = async () => {
  if (!tea.value) return
  const name = getTeaLabel(tea.value.id)
  const url = window.location.href
  const payload = {
    title: `${name}｜清韵茶庄`,
    text: `${name}：${tea.value.tagline}`,
    url
  }
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(payload)
      showShareStatus('分享完成')
      return
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
  }
  const copied = await copyText(`${name}｜清韵茶庄\n${url}`)
  showShareStatus(copied ? '链接已复制，可粘贴分享' : '分享失败，请手动复制浏览器地址')
}

onUnmounted(() => {
  if (shareTimer) window.clearTimeout(shareTimer)
})

watch(() => route.params.id, id => {
  if (!teaTypes.some(item => item.id === id)) router.replace('/tea')
}, { immediate: true })
</script>

<template>
  <div v-if="tea && spec" class="page-view compact-page tea-detail-page">
    <div class="detail-back section-pad">
      <RouterLink to="/tea" class="back-link">← 全部茶叶</RouterLink>
      <RouterLink to="/favorites" class="detail-favorites-link">茶知识收藏 <b>{{ count }}</b></RouterLink>
    </div>

    <section class="tea-detail-hero section-pad">
      <div class="tea-detail-photo"><img :src="tea.image" :alt="`${tea.name}氛围示意图`" /><span>氛围示意图 · 非对应茶品实拍</span></div>
      <div class="tea-detail-intro">
        <span class="kicker">{{ tea.en }}</span>
        <h1>{{ getTeaLabel(tea.id) }}</h1>
        <p>{{ tea.tagline }}</p>
        <div class="tea-badges"><span>{{ tea.category }}</span><span>{{ tea.brewTemp }}</span></div>
        <div class="tea-detail-actions">
          <FavoriteButton :tea-id="tea.id" label />
          <button type="button" class="share-button" @click="shareTea">分享这款茶 <span>↗</span></button>
        </div>
        <p v-if="shareStatus" class="share-message" role="status">{{ shareStatus }}</p>
      </div>
    </section>

    <section class="tea-detail-facts section-pad">
      <div class="detail-fact-grid">
        <article>
          <span>基本特点</span>
          <p>{{ tea.features }}</p>
        </article>
        <article>
          <span>香气与口感</span>
          <p>{{ tea.aroma }}<br />{{ tea.taste }}</p>
        </article>
        <article>
          <span>适合谁</span>
          <p>{{ tea.suitableFor }}</p>
        </article>
        <article class="detail-brew">
          <span>推荐冲泡</span>
          <div class="mini-params">
            <div><b>{{ leafLabel }}</b><small>茶叶</small></div>
            <div><b>{{ spec.waterMl }}ml</b><small>水量</small></div>
            <div><b>{{ spec.tempMin }}–{{ spec.tempMax }}℃</b><small>水温</small></div>
            <div><b>{{ spec.firstSteep }}</b><small>第一泡</small></div>
          </div>
          <RouterLink :to="`/brew?tea=${tea.id}`" class="text-link">看完整冲泡步骤 <span>→</span></RouterLink>
        </article>
        <article class="detail-experience">
          <span>品饮体验与场景</span>
          <div class="experience-columns">
            <div><h3>喝起来</h3><p>{{ tea.experience }}</p></div>
            <div><h3>适合场景</h3><p>{{ tea.occasions }}</p></div>
          </div>
          <small>风味与饮用场景描述，不构成健康或功效建议。</small>
        </article>
      </div>
    </section>

    <p class="tea-caution">{{ teaContentNote }}</p>
  </div>
</template>
