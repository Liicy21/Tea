<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BrewGuide from '../components/BrewGuide.vue'
import PageVisual from '../components/PageVisual.vue'

const route = useRoute()
const initialId = computed(() => typeof route.query.tea === 'string' ? route.query.tea : '')
</script>

<template>
  <div class="page-view compact-page brew-page">
    <PageVisual
      image="/images/tea-red-v2.webp"
      alt="正在倒出的红茶茶汤"
      kicker="HOW TO BREW / 03"
      description="先选茶类，再看用量、水温与时间。参数是参考值，最终按茶叶状态和自己的口味微调。"
      caption="POUR · STEEP · DRINK"
      compact
    >
      <template #title>照着参数，泡一杯。</template>
      <template #extra>
        <div class="brew-ritual" aria-hidden="true">
          <span><b>01</b>制茶</span><i></i>
          <span><b>02</b>倒茶</span><i></i>
          <span><b>03</b>饮茶</span>
        </div>
      </template>
    </PageVisual>

    <section class="brew-main section-pad">
      <BrewGuide :initial-id="initialId" />
    </section>
  </div>
</template>
