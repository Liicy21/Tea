<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { type Category, type Product } from '../data/products'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'
import { lockBodyScroll, unlockBodyScroll } from '../composables/useScrollLock'

type Filter = '全部' | Category

const route = useRoute()
const router = useRouter()
const { addToCart } = useCart()
const { products, categories } = useProducts()
const detail = ref<Product | null>(null)
const addedId = ref('')
let addedTimer: number | undefined
let detailLocked = false

const addToBasket = (product: Product) => {
  addToCart(product)
  addedId.value = product.id
  if (addedTimer) window.clearTimeout(addedTimer)
  addedTimer = window.setTimeout(() => { addedId.value = '' }, 1600)
}

const resolveCategory = (value: unknown): Filter =>
  typeof value === 'string' && categories.some(category => category.label === value)
    ? value as Category
    : '全部'

const selected = ref<Filter>(resolveCategory(route.query.category))
const filteredProducts = computed(() => selected.value === '全部' ? products.value : products.value.filter(product => product.category === selected.value))
const selectedIntro = computed(() => selected.value === '全部' ? '以英德茶为核心，浏览清韵茶庄的茶与岭南风物。' : categories.find(category => category.label === selected.value)?.description ?? '')

watch(() => route.query.category, value => {
  selected.value = resolveCategory(value)
})

const selectCategory = (label: Filter) => {
  selected.value = label
  const query = { ...route.query }
  const changed = label === '全部' ? 'category' in query : query.category !== label
  if (!changed) return
  if (label === '全部') delete query.category
  else query.category = label
  router.push({ query })
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && detail.value) detail.value = null
}

watch(detail, value => {
  if (value && !detailLocked) {
    detailLocked = true
    lockBodyScroll()
  } else if (!value && detailLocked) {
    detailLocked = false
    unlockBodyScroll()
  }
})

onMounted(() => window.addEventListener('keydown', onKeydown))

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (addedTimer) window.clearTimeout(addedTimer)
  if (detailLocked) {
    detailLocked = false
    unlockBodyScroll()
  }
})
</script>

<template>
  <div class="page-view products-page">
    <section class="page-hero products-hero section-pad"><div><span class="kicker">THE COLLECTION / 01</span><h1>先看茶，<br /><i>再看岭南。</i></h1></div><div class="page-hero-note"><span>QINGYUN TEA HOUSE</span><p>{{ selectedIntro }}真实品牌与规格信息，将由茶庄后续补充。</p></div></section>
    <section class="product-list section-pad">
      <p class="basket-guide">「＋ 茶篮」＝把商品加入待购清单，可在「我的」导出给店主；收藏茶知识不会进入茶篮。</p>
      <div class="filter-bar"><span>COLLECTIONS / {{ String(filteredProducts.length).padStart(2, '0') }}</span><div class="filter-tabs"><button :class="{ active: selected === '全部' }" @click="selectCategory('全部')">全部</button><button v-for="category in categories" :key="category.label" :class="{ active: selected === category.label, 'filter-core': category.label === '茶叶' }" @click="selectCategory(category.label)">{{ category.label }}</button></div></div>
      <div class="product-grid">
        <article v-for="product in filteredProducts" :key="product.id" class="product-card" :class="{ 'product-card--tea': product.category === '茶叶' }" tabindex="0" @click="detail = product" @keydown.enter="detail = product" @keydown.space.prevent="detail = product">
          <div class="product-image"><img :src="product.image" :alt="product.name" /><span>{{ product.eyebrow }}</span><i v-if="product.category === '茶叶'" class="tea-priority">TEA / CORE</i></div>
          <div class="product-info"><div><h2>{{ product.name }}</h2><p>{{ product.description }}</p><div v-if="product.notes" class="tasting-notes"><span v-for="note in product.notes" :key="note">{{ note }}</span></div></div><div class="product-card-actions"><button type="button" class="product-add" @click.stop="addToBasket(product)" @keydown.stop>{{ addedId === product.id ? '已加入' : '＋ 茶篮' }}</button><button aria-label="查看详情">↗</button></div></div>
        </article>
      </div>
    </section>
    <div v-if="detail" class="detail-backdrop" @click.self="detail = null">
      <aside class="detail-panel" role="dialog" aria-modal="true" :aria-label="detail.name">
        <button class="close-button" aria-label="关闭详情" @click="detail = null">×</button>
        <img :src="detail.image" :alt="detail.name" />
        <span class="kicker">{{ detail.eyebrow }}</span>
        <h2>{{ detail.name }}</h2>
        <p>{{ detail.detail }}</p>
        <div v-if="detail.notes" class="tasting-notes"><span v-for="note in detail.notes" :key="note">{{ note }}</span></div>
        <div class="detail-buy">
          <span class="detail-weight" v-if="detail.weight">{{ detail.weight }} · 详情见门店</span>
          <button type="button" class="button button-dark" @click="addToBasket(detail)">{{ addedId === detail.id ? '已加入茶篮' : '加入茶篮' }}</button>
        </div>
        <p class="cart-inline-note">茶篮暂存于本机，仅作到店确认，不提供在线支付；收藏茶知识不会自动加入茶篮。<RouterLink to="/me">去我的茶篮 <span>→</span></RouterLink></p>
        <div class="detail-foot">信息占位 · 以门店实际为准</div>
      </aside>
    </div>
  </div>
</template>
