// 首页
var catalog = require('../../data/catalog.js')
var store = require('../../data/store.js')
var font = require('../../data/font.js')
var cloud = require('../../data/cloud.js')

Page({
  data: {
    fs: font.getScale(),
    site: catalog.siteInfo,
    heroImage: catalog.IMG + 'hero-v2.jpg',
    products: [],
    categories: catalog.categories,
    cartCount: 0,
    guides: [
      { index: '01', title: '认识茶', text: '五类茶的工艺与风味', path: '/pages/tea/tea' },
      { index: '02', title: '送礼指南', text: '按对象与预算选一份茶', path: '/pages/choose/choose?tab=gift' },
      { index: '03', title: '冲泡指南', text: '把克数、水温、时间说清楚', path: '/pages/brew/brew' }
    ]
  },
  onShow: function () {
    this.setData({ cartCount: store.getCartCount() })
  },
  onLoad: function () {
    var self = this
    // 首屏先用同步数据（缓存/本地）秒开
    var initial = cloud.getProductsSync()
    this.allProducts = initial
    this.setData({ products: initial.slice(0, 3) })
    // 后台刷新云端，成功后再覆盖显示
    cloud.refresh(function (products, fromCloud) {
      self.allProducts = products
      self.setData({ products: products.slice(0, 3) })
    })
  },
  goProducts: function () {
    wx.switchTab({ url: '/pages/tea/tea' })
  },
  goGuide: function (e) {
    var path = e.currentTarget.dataset.path
    if (path.indexOf('?') > 0) {
      var base = path.split('?')[0]
      wx.navigateTo({
        url: path,
        fail: function () { wx.switchTab({ url: base }) }
      })
    } else if (path === '/pages/brew/brew') {
      wx.navigateTo({ url: path })
    } else {
      wx.switchTab({ url: path })
    }
  },
  goDetail: function (e) {
    wx.navigateTo({ url: '/pages/tea-detail/tea-detail?id=' + e.currentTarget.dataset.id })
  },
  addCart: function (e) {
    var id = e.currentTarget.dataset.id
    var list = this.allProducts || catalog.products
    var product = list.filter(function (p) { return p.id === id })[0]
    if (!product) return
    var count = store.addToCart(product)
    this.setData({ cartCount: count })
    wx.showToast({ title: '已加入茶篮', icon: 'success' })
  },
  goMine: function () {
    wx.switchTab({ url: '/pages/mine/mine' })
  },
  onFontChange: function (e) {
    this.setData({ fs: e.detail.scale })
  }
})
