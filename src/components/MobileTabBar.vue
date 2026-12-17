<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { useCart } from '../composables/useCart'

const route = useRoute()
const { count: cartCount } = useCart()

const items = [
  {
    to: '/',
    label: '首页',
    paths: ['M4 11.5 12 5l8 6.5V20H4z', 'M9.5 20v-5h5v5']
  },
  {
    to: '/tea',
    label: '茶叶',
    paths: ['M20 4c0 8-5 13-13 13 0-8 5-13 13-13Z', 'M4 20c3-6 7-9 12-11']
  },
  {
    to: '/choose',
    label: '选茶',
    paths: ['M4 7h9', 'M17 7h3', 'M4 17h3', 'M11 17h9', 'M15 4v6', 'M9 14v6']
  },
  {
    to: '/me',
    label: '我的',
    paths: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M4 21c0-4 3.6-6 8-6s8 2 8 6']
  }
]

const isActive = (path: string) => {
  if (path === '/me' && ['/me', '/favorites'].includes(route.path)) return true
  return path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <nav class="mobile-tabbar" aria-label="主导航">
    <RouterLink v-for="item in items" :key="item.to" :to="item.to" :class="{ active: isActive(item.to) }">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path v-for="path in item.paths" :key="path" :d="path" />
      </svg>
      <span>{{ item.label }}</span>
      <i v-if="item.to === '/me' && cartCount" class="tab-badge">{{ cartCount > 99 ? '99+' : cartCount }}</i>
    </RouterLink>
  </nav>
</template>
