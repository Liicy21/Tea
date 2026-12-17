// 字号缩放公共模块：把本地保存的档位换算成缩放倍数
var KEY = 'qingyun_font_scale'
var MAP = { normal: 1, large: 1.2, xlarge: 1.4 }

function getScale() {
  var saved = wx.getStorageSync(KEY)
  return MAP[saved] || 1
}

module.exports = { getScale: getScale }
