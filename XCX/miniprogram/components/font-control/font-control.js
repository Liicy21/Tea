// 字号调节组件：标准 / 大字 / 超大 三档，本地持久化
var KEY = 'qingyun_font_scale'
var LEVELS = [
  { key: 'normal', label: '标准', value: 1, sample: '标准' },
  { key: 'large', label: '大字', value: 1.2, sample: '大字' },
  { key: 'xlarge', label: '超大', value: 1.4, sample: '超大' }
]

Component({
  data: {
    open: false,
    levels: LEVELS,
    current: 'normal',
    currentValue: 1
  },
  lifetimes: {
    attached: function () {
      var saved = wx.getStorageSync(KEY)
      var level = LEVELS.filter(function (l) { return l.key === saved })[0] || LEVELS[0]
      this.setData({ current: level.key, currentValue: level.value })
      this.triggerEvent('change', { scale: level.value })
    }
  },
  methods: {
    toggle: function () {
      this.setData({ open: !this.data.open })
    },
    choose: function (e) {
      var key = e.currentTarget.dataset.key
      var level = LEVELS.filter(function (l) { return l.key === key })[0]
      if (!level) return
      wx.setStorageSync(KEY, level.key)
      this.setData({ current: level.key, currentValue: level.value, open: false })
      this.triggerEvent('change', { scale: level.value })
    },
    stop: function () {}
  }
})
