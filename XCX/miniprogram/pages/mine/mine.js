// 我的：茶篮 + 收藏 + 联系茶庄
var catalog = require('../../data/catalog.js')
var store = require('../../data/store.js')
var font = require('../../data/font.js')

Page({
  data: {
    fs: font.getScale(),
    site: catalog.siteInfo,
    tab: 'cart',
    cart: [],
    total: 0,
    favTeas: [],
    cartText: ''
  },
  onShow: function () {
    this.refresh()
  },
  refresh: function () {
    var favIds = store.getFavorites()
    var self = this
    var favTeas = favIds.map(function (id) {
      var t = catalog.teaTypes.filter(function (x) { return x.id === id })[0]
      return t ? { id: t.id, name: t.name, image: t.image, en: t.en, tagline: t.tagline } : null
    }).filter(function (x) { return x })
    this.setData({
      cart: store.getCart(),
      total: store.cartTotal(),
      favTeas: favTeas
    })
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab })
  },
  changeQty: function (e) {
    var id = e.currentTarget.dataset.id
    var delta = Number(e.currentTarget.dataset.delta)
    store.updateCartQty(id, delta)
    this.refresh()
  },
  removeItem: function (e) {
    var self = this
    var id = e.currentTarget.dataset.id
    wx.showModal({
      title: '移除商品',
      content: '确定从茶篮移除吗？',
      success: function (res) {
        if (res.confirm) {
          store.removeFromCart(id)
          self.refresh()
        }
      }
    })
  },
  exportCart: function () {
    var text = store.exportCartText(this.data.site.name)
    this.setData({ cartText: text })
    var self = this
    wx.setClipboardData({
      data: text,
      success: function () {
        wx.showToast({ title: '清单已复制', icon: 'success' })
      }
    })
  },
  clearCart: function () {
    var self = this
    wx.showModal({
      title: '清空茶篮',
      content: '确定清空全部商品吗？',
      success: function (res) {
        if (res.confirm) {
          store.clearCart()
          self.refresh()
        }
      }
    })
  },
  goTea: function (e) {
    wx.navigateTo({ url: '/pages/tea-detail/tea-detail?id=' + e.currentTarget.dataset.id })
  },
  goFavorites: function () {
    this.setData({ tab: 'fav' })
  },
  callPhone: function () {
    if (this.data.site.phoneHref) {
      wx.makePhoneCall({ phoneNumber: this.data.site.phoneHref })
    } else {
      wx.showToast({ title: '联系电话待补充', icon: 'none' })
    }
  },
  onFontChange: function (e) {
    this.setData({ fs: e.detail.scale })
  }
})
