<script setup lang="ts">
import { computed, ref } from 'vue'
import { siteInfo } from '../data/site'
import { copyText } from '../utils/clipboard'

const copied = ref('')
const isPending = (value: string) => !value || value.includes('待补充')
const phoneHref = computed(() => siteInfo.phoneHref || siteInfo.phone.replace(/[^\d+]/g, ''))
const phoneReady = computed(() => !isPending(siteInfo.phone) && phoneHref.value.length >= 5)
const addressPending = computed(() => isPending(siteInfo.address))
const wechatPending = computed(() => isPending(siteInfo.wechat))
const mapReady = computed(() => Boolean(siteInfo.mapUrl))
const pendingCount = computed(() => [siteInfo.address, siteInfo.phone, siteInfo.wechat, siteInfo.hours].filter(isPending).length)

let copyTimer: number | undefined
const showCopied = (message: string) => {
  copied.value = message
  if (copyTimer) window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => { copied.value = '' }, 3000)
}

const copyValue = async (kind: string, value: string) => {
  if (isPending(value)) return
  const ok = await copyText(value)
  showCopied(ok ? `${kind}已复制` : '复制失败，请长按文字手动复制')
}
</script>

<template>
  <div class="page-view contact-page">
    <section class="page-hero contact-hero section-pad">
      <div><span class="kicker">COME SAY HELLO / 03</span><h1>茶庄不远，<br /><i>等你来坐坐。</i></h1></div>
      <div class="page-hero-note"><span>VISIT QINGYUN</span><p v-if="pendingCount">仍有 {{ pendingCount }} 项门店资料待补充；补齐后会在这里提供拨号、复制地址与地图入口。</p><p v-else>电话、地址与营业时间已由茶庄确认，可直接拨号或导航到店。</p></div>
    </section>

    <section class="contact-grid section-pad section-paper">
      <div class="contact-details">
        <div class="contact-row">
          <span>门店名称</span>
          <strong>{{ siteInfo.name }}</strong>
          <p>{{ siteInfo.region }} · {{ siteInfo.nameEn }}</p>
        </div>
        <div class="contact-row">
          <span>联系电话</span>
          <strong v-if="phoneReady"><a :href="`tel:${phoneHref}`">{{ siteInfo.phone }}</a></strong>
          <strong v-else>{{ siteInfo.phone }}</strong>
          <p v-if="!phoneReady">电话待茶庄确认，补齐后可直接点击拨号。</p>
        </div>
        <div class="contact-row">
          <span>微信联系</span>
          <strong>{{ siteInfo.wechat }}</strong>
          <button v-if="!wechatPending" type="button" class="inline-copy" @click="copyValue('微信号', siteInfo.wechat)">复制微信号</button>
          <p v-else>微信号待茶庄确认，补齐后提供复制入口。</p>
        </div>
        <div class="contact-row">
          <span>门店地址</span>
          <strong>{{ siteInfo.address }}</strong>
          <button v-if="!addressPending" type="button" class="inline-copy" @click="copyValue('地址', siteInfo.address)">复制地址</button>
          <p v-else>地址待茶庄确认，补齐后提供复制与地图入口。</p>
        </div>
        <div class="contact-row">
          <span>营业时间</span>
          <strong>{{ siteInfo.hours }}</strong>
          <p v-if="isPending(siteInfo.hours)">营业时间待茶庄确认。</p>
        </div>

        <div class="contact-actions">
          <a v-if="phoneReady" :href="`tel:${phoneHref}`" class="button button-dark">拨打电话</a>
          <button v-else type="button" class="button button-outline" disabled>电话待补充</button>
          <button type="button" class="button button-outline" :disabled="addressPending" @click="copyValue('地址', siteInfo.address)">
            {{ addressPending ? '地址待补充' : '复制地址' }}
          </button>
          <a v-if="mapReady" :href="siteInfo.mapUrl" target="_blank" rel="noopener" class="button button-outline">查看地图 <span>↗</span></a>
          <button v-else type="button" class="button button-outline" disabled>地图待补充</button>
        </div>
        <p v-if="copied" class="copy-message" role="status">{{ copied }}</p>

        <div class="contact-note"><span>一条小提示</span><p>{{ siteInfo.contactNote }}</p></div>
      </div>

      <div class="map-placeholder">
        <div class="map-grid"></div>
        <div class="map-pin">清韵<br />茶庄</div>
        <span>MAP / NAVIGATION AREA</span>
        <small>{{ siteInfo.mapNote }}</small>
        <a v-if="mapReady" :href="siteInfo.mapUrl" target="_blank" rel="noopener" class="map-link">查看地图 <span>↗</span></a>
      </div>
    </section>

    <section class="contact-bottom section-pad"><span class="kicker">A SMALL NOTE</span><h2>先发消息，<br /><i>我们好为你留一壶茶。</i></h2></section>
  </div>
</template>
