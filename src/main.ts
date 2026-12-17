import { createApp } from 'vue'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles.css'

const MAX_HISTORY_POSITION = 4
let cappingHistory = false

const router = createRouter({
  // 生产静态托管无法保证所有子路径回退到 index.html，使用 hash 路由保证刷新与深链可用。
  history: import.meta.env.PROD ? createWebHashHistory() : createWebHistory(),
  routes: [
    { path: '/', component: () => import('./views/HomeView.vue'), meta: { title: '首页｜清韵茶庄' } },
    { path: '/tea', component: () => import('./views/TeaIndexView.vue'), meta: { title: '茶叶｜清韵茶庄' } },
    { path: '/tea/:id', component: () => import('./views/TeaDetailView.vue'), meta: { title: '茶叶详情｜清韵茶庄' } },
    { path: '/favorites', component: () => import('./views/FavoritesView.vue'), meta: { title: '茶知识收藏｜清韵茶庄' } },
    { path: '/me', component: () => import('./views/MyView.vue'), meta: { title: '我的｜清韵茶庄' } },
    { path: '/choose', component: () => import('./views/ChooseView.vue'), meta: { title: '选茶｜清韵茶庄' } },
    { path: '/brew', component: () => import('./views/BrewView.vue'), meta: { title: '泡茶｜清韵茶庄' } },
    { path: '/products', component: () => import('./views/ProductsView.vue'), meta: { title: '门店品类｜清韵茶庄' } },
    { path: '/about', component: () => import('./views/AboutView.vue'), meta: { title: '茶庄介绍｜清韵茶庄' } },
    { path: '/contact', component: () => import('./views/ContactView.vue'), meta: { title: '联系我们｜清韵茶庄' } },
    { path: '/tea-knowledge', redirect: '/tea' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    if (to.path === from.path) return false
    return { top: 0, behavior: 'smooth' }
  }
})

router.beforeEach(to => {
  if (cappingHistory) {
    cappingHistory = false
    return true
  }
  const position = window.history.state?.position
  if (to.path !== '/' && typeof position === 'number' && position >= MAX_HISTORY_POSITION) {
    // 内部浏览最多保留约 4 层，超出后用 replace 覆盖当前记录，避免越点越深。
    cappingHistory = true
    return { path: to.path, query: to.query, hash: to.hash, replace: true }
  }
  return true
})

router.afterEach(to => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : '清韵茶庄'
  document.title = title
})

createApp(App).use(router).mount('#app')
