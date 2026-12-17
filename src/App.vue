<script setup lang="ts">
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import MobileTabBar from './components/MobileTabBar.vue'

const route = useRoute()
const router = useRouter()

const navItems = [
  { to: '/', label: '首页' },
  { to: '/tea', label: '茶叶' },
  { to: '/choose', label: '选茶' },
  { to: '/me', label: '我的' }
]

const goBack = () => {
  const position = window.history.state?.position
  if (typeof position === 'number' && position > 1) router.back()
  else router.push('/')
}

const isActive = (path: string) => {
  if (path === '/me' && ['/me', '/favorites'].includes(route.path)) return true
  return path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <div class="site-shell" :class="{ 'home-shell': route.path === '/' }">
    <header class="site-header">
      <button v-if="route.path !== '/'" type="button" class="header-back" aria-label="返回上一页" @click="goBack">←</button>
      <RouterLink to="/" class="brand-lockup">
        <span class="brand-mark" aria-hidden="true"><i></i><i></i></span>
        <span><strong>清韵茶庄</strong><small>QINGYUN TEA HOUSE · YINGDE</small></span>
      </RouterLink>
      <div class="header-context">广东英德 · 岭南茶事</div>
      <nav class="main-nav">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" :class="{ active: isActive(item.to) }">{{ item.label }}</RouterLink>
      </nav>
      <RouterLink to="/contact" class="header-cta">到店坐坐 <span>↗</span></RouterLink>
    </header>
    <main><RouterView /></main>
    <footer class="site-footer">
      <div class="footer-brand"><div class="footer-seal">清<br />韵</div><div><strong>清韵茶庄</strong><p>以英德茶为根，收藏岭南日常。</p></div></div>
      <div class="footer-note">© 2026 清韵茶庄<br />品牌信息与产品资料持续完善中</div>
    </footer>
  </div>
  <MobileTabBar />
</template>
