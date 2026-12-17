// 茶叶详情：茶知识(id=red/green/...) 或 门店产品(id=tea-01/local-01...)
var catalog = require('../../data/catalog.js')
var store = require('../../data/store.js')
var font = require('../../data/font.js')
var cloud = require('../../data/cloud.js')

Page({
  data: {
    fs: font.getScale(),
    type: 'tea',
    tea: null,
    product: null,
    isFav: false,
    brewSpec: null,
    note: '',
    cartCount: 0
  },
  onLoad: function (options) {
    var id = options && options.id ? options.id : 'red'
    var self = this
    this.productId = id
    // 先找茶类知识
    var tea = catalog.teaTypes.filter(function (t) { return t.id === id })[0]
    if (tea) {
      var spec = catalog.brewSpecs.filter(function (b) { return b.id === id })[0]
      self.setData({
        type: 'tea', tea: tea, brewSpec: spec || null,
        isFav: store.isFavorite(id),
        note: catalog.teaContentNote,
        cartCount: store.getCartCount()
      })
      return
    }
    // 门店产品：先用同步数据秒开
    var initial = cloud.getProductsSync()
    var product = initial.filter(function (p) { return p.id === id })[0]
    if (product) {
      self.setData({
        type: 'product', product: product,
        note: '产品规格、等级、价格等信息待茶庄确认后补充。此处为展示占位，不代表具体商品承诺。',
        cartCount: store.getCartCount()
      })
    }
    // 云回来后刷新当前产品（只更新门店产品页）
    var isKnowledge = !!tea
    if (!isKnowledge) {
      cloud.refresh(function (products) {
        var fresh = products.filter(function (p) { return p.id === self.productId })[0]
        if (fresh) self.setData({ product: fresh })
      })
    }
  },
  toggleFav: function () {
    if (!this.data.tea) return
    var favs = store.toggleFavorite(this.data.tea.id)
    this.setData({ isFav: favs.indexOf(this.data.tea.id) >= 0 })
    wx.showToast({ title: this.data.isFav ? '已收藏' : '已取消', icon: 'success' })
  },
  addCart: function () {
    var p = this.data.product
    if (!p) return
    var count = store.addToCart(p)
    this.setData({ cartCount: count })
    wx.showToast({ title: '已加入茶篮', icon: 'success' })
  },
  goBrew: function () {
    var id = this.data.tea ? this.data.tea.id : ''
    wx.navigateTo({ url: '/pages/brew/brew' + (id ? '?tea=' + id : '') })
  },
  share: function () {
    wx.showToast({ title: '请用右上角分享', icon: 'none' })
  },
  onFontChange: function (e) {
    this.setData({ fs: e.detail.scale })
  }
})
