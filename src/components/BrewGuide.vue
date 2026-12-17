<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { brewDisclaimer, brewSpecs } from '../data/brewing'

const props = withDefaults(defineProps<{ initialId?: string; embedded?: boolean }>(), {
  initialId: '',
  embedded: false
})

const ids = brewSpecs.map(spec => spec.id)
const selectedId = ref(ids.includes(props.initialId) ? props.initialId : 'red')
const selected = computed(() => brewSpecs.find(spec => spec.id === selectedId.value) ?? brewSpecs[0])
const leafLabel = computed(() => selected.value.leafMin === selected.value.leafMax
  ? `${selected.value.leafMin}g`
  : `${selected.value.leafMin}–${selected.value.leafMax}g`)

watch(() => props.initialId, value => {
  if (ids.includes(value)) selectedId.value = value
})
</script>

<template>
  <div class="brew-guide" :class="{ 'brew-guide--embedded': embedded }">
    <div class="brew-select-row">
      <button v-for="spec in brewSpecs" :key="spec.id" :class="{ active: selectedId === spec.id }" @click="selectedId = spec.id">{{ spec.name }}</button>
    </div>

    <div class="brew-card">
      <div class="brew-card-head">
        <div><span class="kicker">{{ selected.en }}</span><h2>{{ selected.name }}</h2></div>
        <span class="brew-vessel">{{ selected.vessel }}</span>
      </div>
      <div class="brew-param-row">
        <div><span>茶叶用量</span><strong>{{ leafLabel }}</strong></div>
        <div><span>水量</span><strong>{{ selected.waterMl }}ml</strong></div>
        <div><span>水温</span><strong>{{ selected.tempMin }}–{{ selected.tempMax }}℃</strong></div>
        <div><span>第一泡</span><strong>{{ selected.firstSteep }}</strong></div>
        <div><span>后续冲泡</span><strong>{{ selected.laterSteep }}</strong></div>
      </div>
      <p class="brew-card-note">品类参考参数，具体产品冲泡建议待茶庄确认；没有温度计时请以实际水温为准。</p>
    </div>

    <div class="brew-steps-block">
      <h3>五步泡好</h3>
      <ol class="brew-simple-steps">
        <li v-for="(step, index) in selected.steps" :key="step"><span>0{{ index + 1 }}</span><p>{{ step }}</p></li>
      </ol>
    </div>

    <div class="brew-mistake"><span>常见错误</span><p>{{ selected.beginnerMistake }}</p></div>

    <div v-if="!embedded" class="brew-links">
      <RouterLink :to="`/tea/${selected.id}`">看这款茶 <span>→</span></RouterLink>
      <RouterLink to="/choose">不知道选什么？<span>→</span></RouterLink>
    </div>

    <p class="brew-note">{{ brewDisclaimer }}参考泡数：{{ selected.steepCount }}。洗茶建议：{{ selected.rinse }}。</p>
  </div>
</template>
