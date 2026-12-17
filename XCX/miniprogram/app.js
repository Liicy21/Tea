// app.js
App({
  globalData: {
    siteName: '清韵茶庄',
    // 云服务开关：false = 纯本地数据模式（不初始化云开发、不调云函数）
    // 以后要接云时改成 true 即可，其余代码不用动。
    useCloud: false,
    cloudReady: false
  },
  onLaunch: function () {
    // 不用云服务：直接返回，数据层自动走本地 data/catalog.js
    if (!this.globalData.useCloud) return

    // 云开发初始化。未开通云开发时 wx.cloud 可能不可用，用 try/catch 保护，
    // 保证小程序在本地数据模式下照常运行（云端优先、本地兜底）。
    try {
      if (wx.cloud) {
        wx.cloud.init({
          // 使用小程序当前关联的环境；如要强制用网站环境，改为 env: 'lexi-d9gb3ruct4fdb9d0e'
          env: wx.cloud.DYNAMIC_CURRENT_ENV,
          traceUser: true
        })
        this.globalData.cloudReady = true
      }
    } catch (e) {
      this.globalData.cloudReady = false
    }
  }
})
