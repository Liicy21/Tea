// 泡茶页
var catalog = require('../../data/catalog.js')
var font = require('../../data/font.js')

Page({
  data: {
    fs: font.getScale(),
    specs: catalog.brewSpecs,
    current: null,
    disclaimer: catalog.brewDisclaimer
  },
  onLoad: function (options) {
    var id = options && options.tea ? options.tea : 'red'
    var found = catalog.brewSpecs.filter(function (b) { return b.id === id })[0]
    if (!found) found = catalog.brewSpecs[0]
    this.setData({ current: found })
  },
  selectTea: function (e) {
    var id = e.currentTarget.dataset.id
    var found = catalog.brewSpecs.filter(function (b) { return b.id === id })[0]
    this.setData({ current: found })
  },
  onFontChange: function (e) {
    this.setData({ fs: e.detail.scale })
  }
})
