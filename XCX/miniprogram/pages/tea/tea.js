// 茶叶列表
var catalog = require('../../data/catalog.js')
var font = require('../../data/font.js')
var cloud = require('../../data/cloud.js')

Page({
  data: {
    fs: font.getScale(),
    teaTypes: catalog.teaTypes,
    tab: 'types',
    note: catalog.teaContentNote,
    productCategories: catalog.categories,
    products: []
  },
  onLoad: function (options) {
    var self = this
    var initial = cloud.getProductsSync()
    this.setData({ products: initial })
    cloud.refresh(function (products) {
      self.setData({ products: products })
    })
    if (options && options.tab === 'products') {
      this.setData({ tab: 'products' })
    }
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab })
  },
  goDetail: function (e) {
    wx.navigateTo({ url: '/pages/tea-detail/tea-detail?id=' + e.currentTarget.dataset.id })
  },
  goBrew: function () {
    wx.navigateTo({ url: '/pages/brew/brew' })
  },
  onFontChange: function (e) {
    this.setData({ fs: e.detail.scale })
  }
})
