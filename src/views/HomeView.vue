<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { siteInfo } from '../data/site'

const { categories, teaProducts } = useProducts()
const heroImage = '/images/hero-v2.webp'
const quickLinks = [
  { to: '/tea', index: '01', title: '认识茶', text: '五类茶的工艺与风味。' },
  { to: '/choose?mode=gift', index: '02', title: '送礼指南', text: '按对象与预算选一份茶。' },
  { to: '/brew', index: '03', title: '冲泡指南', text: '把克数、水温、时间说清楚。' }
]

const categoryTo = (label: string) => label === '茶叶'
  ? '/tea'
  : { path: '/products', query: { category: label } }
</script>

<template>
  <div class="home-page home-page--compact">
    <section class="home-hero">
      <img :src="heroImage" alt="广东英德晨雾茶山" />
      <div class="home-hero-shade"></div>
      <div class="home-hero-copy">
        <span class="hero-kicker">QINGYUN TEA HOUSE · YINGDE</span>
        <h1>英德茶，<em>从山里来。</em></h1>
        <p>广东英德的红茶与绿茶，也把岭南日常放进一张茶桌。</p>
        <div class="home-hero-actions">
          <RouterLink to="/products" class="button button-light">看产品 <span>↗</span></RouterLink>
          <RouterLink to="/tea" class="home-hero-link">认识茶叶 →</RouterLink>
        </div>
      </div>
    </section>

    <section id="shop" class="home-products section-pad">
      <div class="home-section-head">
        <div><span class="kicker">AT THE SHOP / 门店在售</span><h2>产品与风物。</h2></div>
        <RouterLink to="/products" class="text-link">全部产品 <span>→</span></RouterLink>
      </div>
      <p class="home-product-note">具体规格、等级与售价以门店确认为准。</p>
      <div class="home-product-track">
        <RouterLink v-for="product in teaProducts" :key="product.id" :to="{ path: '/products', query: { category: '茶叶' } }" class="home-product-card">
          <div class="home-product-image"><img :src="product.image" :alt="product.name" /><span>{{ product.eyebrow }}</span></div>
          <div class="home-product-copy">
            <span class="category-en">{{ product.notes?.join(' · ') }}</span>
            <h3>{{ product.name }}</h3>
            <p>{{ product.description }}</p>
            <div class="home-product-meta"><small>{{ product.weight ? product.weight + ' · ' : '' }}详情见门店</small></div>
          </div>
          <span class="home-product-arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </div>
      <div class="home-product-footer">
        <span>土特产与更多门店风物，请查看完整产品页。</span>
        <RouterLink to="/products" class="button button-dark">查看全部产品 <span>↗</span></RouterLink>
      </div>
    </section>

    <section class="home-categories section-pad section-paper">
      <div class="home-section-head">
        <div><span class="kicker">AT THE SHOP</span><h2>茶与风物。</h2></div>
        <p>茶是核心，也收一些适合佐茶的岭南物产。</p>
      </div>
      <div class="home-category-grid">
        <RouterLink v-for="(category, index) in categories" :key="category.label" :to="categoryTo(category.label)" class="home-category-card">
          <img :src="category.image" :alt="category.label" />
          <div><span>0{{ index + 1 }}</span><h3>{{ category.label }}</h3></div>
        </RouterLink>
      </div>
    </section>

    <section class="home-tools section-pad">
      <div class="home-section-head"><div><span class="kicker">QUICK GUIDE</span><h2>三个入口。</h2></div></div>
      <div class="home-tool-grid">
        <RouterLink v-for="item in quickLinks" :key="item.to" :to="item.to" class="home-tool-card">
          <span>{{ item.index }}</span>
          <div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div>
          <b aria-hidden="true">→</b>
        </RouterLink>
      </div>
    </section>

    <section class="home-contact section-pad section-paper">
      <div class="home-contact-card">
        <span class="kicker">COME BY SOMETIME</span>
        <h2>路过的话，<br />来喝杯茶。</h2>
        <div class="home-contact-info">
          <div><span>门店地址</span><strong>{{ siteInfo.address }}</strong></div>
          <div><span>营业时间</span><strong>{{ siteInfo.hours }}</strong></div>
        </div>
        <RouterLink to="/contact" class="button button-dark">联系茶庄 <span>↗</span></RouterLink>
      </div>
    </section>
  </div>
</template>
