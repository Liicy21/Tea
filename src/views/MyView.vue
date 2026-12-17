<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import PageVisual from '../components/PageVisual.vue'
import { useCart } from '../composables/useCart'
import { useFavorites } from '../composables/useFavorites'
import { getTeaLabel } from '../data/teaKnowledge'
import { siteInfo } from '../data/site'
import { copyText } from '../utils/clipboard'

const { lines, count, lineCount, increment, decrement, removeFromCart } = useCart()
const { favorites, removeFavorite } = useFavorites()

const copied = ref('')
const exportState = ref('')
let copyTimer: number | undefined

const pad = (value: number) => String(value).padStart(2, '0')

const exportText = computed(() => {
  const now = new Date()
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
  const rows = lines.value.map((line, index) => {
    const weight = line.product.weight ? ` / ${line.product.weight}` : ''
    return `${index + 1}. ${line.product.name}${weight} × ${line.qty}`
  })
  const head = ['清韵茶庄 · 选茶清单', `导出时间：${stamp}`, '']
  return [
    ...head,
    ...rows,
    '',
    '说明：以上为选茶意向清单，规格、库存与价格请到店确认；不含运费与在线支付。',
    '把这份清单发到微信给店主，即可完成选购。'
  ].join('\n')
})

const copyCart = async () => {
  if (!lineCount.value) return
  const ok = await copyText(exportText.value)
  exportState.value = ok ? '清单已复制，回到微信粘贴给店主即可。' : '复制失败，请展开下方清单原文长按复制。'
}

const shareCart = async () => {
  if (!lineCount.value) return
  if (navigator.share) {
    try {
      await navigator.share({ title: '清韵茶庄 · 茶篮清单', text: exportText.value })
      exportState.value = '已打开分享，选择微信发给店主即可。'
      return
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
  }
  const ok = await copyText(exportText.value)
  exportState.value = ok ? '当前浏览器不支持直接分享，清单已复制，回到微信粘贴给店主即可。' : '复制失败，请展开下方清单原文长按复制。'
}
const isPending = (value: string) => !value || value.includes('待补充')
const phoneHref = computed(() => siteInfo.phoneHref || siteInfo.phone.replace(/[^\d+]/g, ''))
const phoneReady = computed(() => !isPending(siteInfo.phone) && phoneHref.value.length >= 5)
const wechatPending = computed(() => isPending(siteInfo.wechat))
const addressPending = computed(() => isPending(siteInfo.address))
const pendingCount = computed(() => [siteInfo.address, siteInfo.phone, siteInfo.wechat, siteInfo.hours].filter(isPending).length)

const copyValue = async (kind: string, value: string) => {
  if (isPending(value)) return
  const ok = await copyText(value)
  copied.value = ok ? `${kind}已复制` : '复制失败，请长按文字手动复制'
  if (copyTimer) window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => { copied.value = '' }, 3000)
}

onUnmounted(() => {
  if (copyTimer) window.clearTimeout(copyTimer)
})
</script>

<template>
  <div class="page-view compact-page me-page">
    <PageVisual
      image="/images/tea-table-v2.webp"
      alt="茶桌上的茶器与茶杯"
      kicker="MY QINGYUN / 04"
      description="茶篮放准备购买的商品，收藏记喜欢的茶知识。两件事分开收，不会混在一起。"
      caption="MY TEA, MY PACE"
      compact
    >
      <template #title>好茶，慢慢挑。</template>
    </PageVisual>

    <section id="basket" class="me-section section-pad">
      <div class="me-head">
        <div><span class="kicker">MY BASKET</span><h2>茶篮</h2></div>
        <span v-if="lineCount" class="me-count">{{ lineCount }} 款 · {{ count }} 件</span>
      </div>

      <p class="me-section-intro">茶篮＝准备到店购买的商品，可导出清单发给店主。收藏茶知识不会自动进茶篮。</p>

      <div v-if="!lineCount" class="me-empty">
        <div class="empty-seal" aria-hidden="true">茶<br />篮</div>
        <h3>茶篮还是空的。</h3>
        <p>到「门店品类」页点商品上的「＋ 茶篮」，加入想买的茶；收藏茶知识不会进入这里。</p>
        <RouterLink to="/products" class="button button-dark">去门店品类 <span>↗</span></RouterLink>
      </div>

      <template v-else>
        <div class="me-cart-list">
          <article v-for="line in lines" :key="line.product.id" class="me-cart-item">
            <RouterLink :to="{ path: '/products', query: { category: '茶叶' } }" class="me-cart-image">
              <img :src="line.product.image" :alt="line.product.name" />
            </RouterLink>
            <div class="me-cart-copy">
              <span class="category-en">{{ line.product.eyebrow }}</span>
              <h3>{{ line.product.name }}</h3>
              <small v-if="line.product.weight">{{ line.product.weight }}</small>
              <div class="me-qty" :aria-label="`${line.product.name}数量`">
                <button type="button" aria-label="减少数量" @click="decrement(line.product.id)">−</button>
                <span>{{ line.qty }}</span>
                <button type="button" aria-label="增加数量" @click="increment(line.product.id)">＋</button>
              </div>
            </div>
            <div class="me-cart-side">
              <button type="button" class="me-remove" @click="removeFromCart(line.product.id)">移除</button>
            </div>
          </article>
        </div>

        <div class="me-total">
          <span>共 {{ lineCount }} 款 · {{ count }} 件</span>
          <div><small>具体价格以门店为准</small></div>
        </div>
        <p class="me-note">实际规格、库存与售价以茶庄确认为准。本页不提供在线支付。</p>
        <div class="me-actions">
          <RouterLink to="/products" class="button button-dark">继续选茶 <span>↗</span></RouterLink>
          <RouterLink to="/contact" class="button button-outline">联系茶庄确认</RouterLink>
        </div>

        <div class="me-export">
          <button type="button" class="button button-dark" @click="shareCart">分享 / 发给店主 <span>↗</span></button>
          <button type="button" class="button button-outline" @click="copyCart">复制清单</button>
        </div>
        <p v-if="exportState" class="copy-message" role="status">{{ exportState }}</p>
        <details class="me-export-preview">
          <summary>查看清单原文（可长按复制）</summary>
          <pre>{{ exportText }}</pre>
        </details>
        <p class="me-note">导出后回到微信聊天，把清单粘贴或分享给店主，由店主确认规格与价格后完成交易。</p>
      </template>
    </section>

    <section id="favorites" class="me-section section-pad section-paper">
      <div class="me-head">
        <div><span class="kicker">TEA NOTES</span><h2>茶知识收藏</h2></div>
        <RouterLink to="/favorites" class="text-link">完整收藏页 <span>→</span></RouterLink>
      </div>

      <p class="me-section-intro">收藏只记录喜欢的茶知识与冲泡要点，仅保存在本机，不会进入茶篮。</p>

      <div v-if="!favorites.length" class="me-inline-empty">
        <p>还没有收藏的茶知识。在茶叶列表或详情页点一下心形即可；要买茶请到「门店品类」加入茶篮。</p>
        <RouterLink to="/tea" class="text-link">去认识茶 <span>→</span></RouterLink>
      </div>

      <div v-else class="me-fav-list">
        <article v-for="tea in favorites" :key="tea.id" class="me-fav-item">
          <RouterLink :to="`/tea/${tea.id}`" class="me-fav-main">
            <img :src="tea.image" :alt="`${tea.name}氛围示意图`" />
            <div><span class="category-en">{{ tea.en }}</span><h3>{{ getTeaLabel(tea.id) }}</h3><p>{{ tea.tagline }}</p></div>
          </RouterLink>
          <button type="button" class="me-fav-remove" @click="removeFavorite(tea.id)">取消收藏</button>
        </article>
      </div>
    </section>

    <section id="contact" class="me-section section-pad">
      <div class="me-head">
        <div><span class="kicker">VISIT QINGYUN</span><h2>联系茶庄</h2></div>
        <RouterLink to="/contact" class="text-link">完整联系页 <span>→</span></RouterLink>
      </div>

      <div class="me-contact-list">
        <div class="me-contact-row">
          <span>联系电话</span>
          <strong v-if="phoneReady"><a :href="`tel:${phoneHref}`">{{ siteInfo.phone }}</a></strong>
          <strong v-else>{{ siteInfo.phone }}</strong>
        </div>
        <div class="me-contact-row">
          <span>微信联系</span>
          <strong>{{ siteInfo.wechat }}</strong>
          <button v-if="!wechatPending" type="button" class="inline-copy" @click="copyValue('微信号', siteInfo.wechat)">复制</button>
        </div>
        <div class="me-contact-row">
          <span>门店地址</span>
          <strong>{{ siteInfo.address }}</strong>
          <button v-if="!addressPending" type="button" class="inline-copy" @click="copyValue('地址', siteInfo.address)">复制</button>
        </div>
        <div class="me-contact-row">
          <span>营业时间</span>
          <strong>{{ siteInfo.hours }}</strong>
        </div>
      </div>
      <p v-if="copied" class="copy-message" role="status">{{ copied }}</p>
      <p class="me-note" v-if="pendingCount">仍有 {{ pendingCount }} 项门店资料待补充，补齐后会在此显示真实联系方式与到店信息。</p>
    </section>
  </div>
</template>
