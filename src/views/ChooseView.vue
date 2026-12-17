<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BrewGuide from '../components/BrewGuide.vue'
import PageVisual from '../components/PageVisual.vue'
import { giftDisclaimer, giftScenarios } from '../data/giftGuide'
import { dailyPreferences, getTeaLabel, teaContentNote } from '../data/teaKnowledge'

type Mode = 'daily' | 'gift' | 'brew'

const route = useRoute()
const router = useRouter()
const resolveMode = (value: unknown): Mode => value === 'gift' ? 'gift' : value === 'brew' ? 'brew' : 'daily'
const mode = ref<Mode>(resolveMode(route.query.mode))
const dailyId = ref(dailyPreferences[0].id)
const giftId = ref(giftScenarios[0].id)

const selectedDaily = computed(() => dailyPreferences.find(item => item.id === dailyId.value) ?? dailyPreferences[0])
const selectedGift = computed(() => giftScenarios.find(item => item.id === giftId.value) ?? giftScenarios[0])

const setMode = (next: Mode) => {
  mode.value = next
  router.replace({ query: next === 'daily' ? {} : { mode: next } })
}

watch(() => route.query.mode, value => {
  mode.value = resolveMode(value)
})
</script>

<template>
  <div class="page-view compact-page choose-page">
    <PageVisual
      image="/images/tea-table-v2.webp"
      alt="茶桌上的茶器与茶杯"
      kicker="CHOOSE TEA / 02"
      description="自己喝、送别人，或者直接看泡茶参数。先选一个方向，再看推荐与理由。"
      caption="A CUP FOR SOMEONE"
    >
      <template #title>选一杯，合适的茶。</template>
    </PageVisual>

    <div class="choose-switch section-pad">
      <button :class="{ active: mode === 'daily' }" @click="setMode('daily')"><span>01</span><b>日常自己喝</b><small>按口味偏好选</small></button>
      <button :class="{ active: mode === 'gift' }" @click="setMode('gift')"><span>02</span><b>买茶送别人</b><small>按对象与预算选</small></button>
      <button :class="{ active: mode === 'brew' }" @click="setMode('brew')"><span>03</span><b>泡茶指南</b><small>按茶类看参数</small></button>
    </div>

    <section v-if="mode === 'daily'" class="choose-section section-pad">
      <div class="choice-grid four">
        <button v-for="item in dailyPreferences" :key="item.id" :class="{ active: dailyId === item.id }" @click="dailyId = item.id">
          <span>{{ item.title }}</span>
          <small>{{ item.profile }}</small>
        </button>
      </div>

      <div class="recommend-panel">
        <div class="recommend-head">
          <span class="kicker">为当前选择推荐</span>
          <h2>{{ selectedDaily.title }}</h2>
          <p>{{ selectedDaily.tip }}</p>
        </div>
        <div class="recommend-teas">
          <div v-for="tea in selectedDaily.teas" :key="tea.teaId">
            <b>{{ getTeaLabel(tea.teaId) }}</b>
            <p>{{ tea.reason }}</p>
          </div>
        </div>
        <RouterLink to="/tea" class="text-link">看看茶叶 <span>→</span></RouterLink>
      </div>
    </section>

    <section v-else-if="mode === 'gift'" class="choose-section section-pad">
      <div class="choice-grid five">
        <button v-for="item in giftScenarios" :key="item.id" :class="{ active: giftId === item.id }" @click="giftId = item.id">
          <span>{{ item.title }}</span>
          <small>{{ item.subtitle }}</small>
        </button>
      </div>

      <div class="recommend-panel gift-panel">
        <div class="recommend-head">
          <span class="kicker">本次推荐</span>
          <h2>{{ selectedGift.title }}</h2>
          <p>优先了解以下茶类，再结合预算与包装做决定。</p>
          <span class="pending-tag">茶类参考 · 具体在售商品待补充</span>
        </div>
        <div class="gift-tea-list">
          <RouterLink v-for="teaId in selectedGift.teas" :key="teaId" :to="`/tea/${teaId}`" class="gift-tea-card">
            <div><b>{{ getTeaLabel(teaId) }}</b><small>{{ selectedGift.teaReasons[teaId] }}</small></div>
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
        <div class="gift-highlights">
          <p v-for="reason in selectedGift.reasons.slice(0, 2)" :key="reason">{{ reason }}</p>
        </div>
        <details class="gift-more">
          <summary>选购注意、包装与预算</summary>
          <div class="gift-advice-grid">
            <div><h3>选购注意</h3><ul><li v-for="caution in selectedGift.cautions" :key="caution">{{ caution }}</li></ul></div>
            <div><h3>包装建议</h3><p>{{ selectedGift.packaging }}</p></div>
            <div><h3>预算建议</h3><p>{{ selectedGift.budget.low }}</p><p>{{ selectedGift.budget.mid }}</p><p>{{ selectedGift.budget.high }}</p></div>
          </div>
        </details>
        <p class="panel-note">{{ giftDisclaimer }}</p>
      </div>
    </section>

    <section v-else class="choose-section choose-brew-section section-pad">
      <div class="brew-embed-head">
        <span class="kicker">BREW GUIDE / 泡茶</span>
        <p>选一个茶类，直接看参考参数，再按茶叶状态微调。</p>
      </div>
      <BrewGuide embedded />
    </section>

    <p class="choose-note">{{ teaContentNote }}</p>
  </div>
</template>
