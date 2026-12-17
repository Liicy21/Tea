// 选茶页：自己喝 / 送别人
var catalog = require('../../data/catalog.js')
var font = require('../../data/font.js')

Page({
  data: {
    fs: font.getScale(),
    tab: 'daily',
    daily: catalog.dailyPreferences,
    gifts: catalog.giftScenarios,
    giftDisclaimer: catalog.giftDisclaimer,
    activeGift: null
  },
  onLoad: function (options) {
    // 给送礼场景的茶类 id 补上中文名
    var gifts = catalog.giftScenarios.map(function (g) {
      var teaNames = g.teas.map(function (id) {
        return { id: id, name: catalog.getTeaName(id) }
      })
      var item = {}
      for (var k in g) { item[k] = g[k] }
      item.teaNames = teaNames
      return item
    })
    this.setData({ gifts: gifts })
    if (options && options.tab === 'gift') {
      this.setData({ tab: 'gift' })
    }
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab })
  },
  toggleGift: function (e) {
    var id = e.currentTarget.dataset.id
    this.setData({ activeGift: this.data.activeGift === id ? null : id })
  },
  goTea: function (e) {
    wx.navigateTo({ url: '/pages/tea-detail/tea-detail?id=' + e.currentTarget.dataset.id })
  },
  goBrew: function () {
    wx.navigateTo({ url: '/pages/brew/brew' })
  },
  onFontChange: function (e) {
    this.setData({ fs: e.detail.scale })
  }
})
