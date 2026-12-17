// 云端数据层：云端优先、本地兜底
// 设计原则：任何情况下都不要让小程序因为"云没配好"而白屏或报错。
// 1. 先同步返回本地数据（页面秒开）
// 2. 后台尝试调云函数拿最新数据
// 3. 云端成功 → 缓存到本地并回调；失败/超时 → 保持本地数据
var catalog = require('./catalog.js')

var CACHE_KEY = 'qingyun_cloud_products'
var CACHE_TS_KEY = 'qingyun_cloud_products_ts'
var CACHE_TTL = 10 * 60 * 1000 // 10 分钟
var CALL_TIMEOUT = 4000 // 云函数调用超时（毫秒）

function getCached() {
  try {
    var data = wx.getStorageSync(CACHE_KEY)
    var ts = wx.getStorageSync(CACHE_TS_KEY)
    if (data && Array.isArray(data) && data.length && ts && (Date.now() - ts < CACHE_TTL)) {
      return data
    }
  } catch (e) {}
  return null
}

function saveCache(products) {
  try {
    wx.setStorageSync(CACHE_KEY, products)
    wx.setStorageSync(CACHE_TS_KEY, Date.now())
  } catch (e) {}
}

// 用本地产品做底，把云端的可变字段（价格/描述/规格）覆盖上去。
// 图片继续用本地路径，规避真机 WebP / 域名白名单问题。
function mergeWithLocal(cloudProducts) {
  var local = catalog.products
  if (!Array.isArray(cloudProducts) || !cloudProducts.length) return local

  var byId = {}
  for (var i = 0; i < local.length; i++) byId[local[i].id] = local[i]

  var merged = []
  for (var j = 0; j < cloudProducts.length; j++) {
    var c = cloudProducts[j]
    var base = byId[c.id]
    if (base) {
      var item = {}
      for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k)) item[k] = base[k]
      if (typeof c.price === 'number') item.price = c.price
      if (c.description) item.description = c.description
      if (c.detail) item.detail = c.detail
      if (c.weight) item.weight = c.weight
      if (c.name) item.name = c.name
      if (c.eyebrow) item.eyebrow = c.eyebrow
      if (Array.isArray(c.notes) && c.notes.length) item.notes = c.notes
      merged.push(item)
      delete byId[c.id]
    } else {
      // 云端有、本地没有的产品：补一条，图片走本地占位
      merged.push({
        id: c.id,
        category: c.category || '茶叶',
        name: c.name,
        eyebrow: c.eyebrow || '',
        description: c.description || '',
        detail: c.detail || '',
        price: c.price,
        weight: c.weight,
        notes: c.notes,
        featured: !!c.featured,
        image: catalog.IMG + 'tea.jpg'
      })
    }
  }
  // 本地有、云端没有的产品仍保留，不丢展示
  for (var id in byId) if (Object.prototype.hasOwnProperty.call(byId, id)) merged.push(byId[id])

  return merged.length ? merged : local
}

// 同步拿当前可用数据（优先缓存，其次本地）——页面首屏用
function getProductsSync() {
  var cached = getCached()
  return cached ? mergeWithLocal(cached) : catalog.products
}

// 异步刷新云端数据。callback(products, fromCloud)
function refresh(callback) {
  var app = getApp()
  var done = false
  var finish = function (products, fromCloud) {
    if (done) return
    done = true
    if (typeof callback === 'function') callback(products, fromCloud)
  }

  // 云开发未初始化 → 直接用本地
  if (!app || !app.globalData || !app.globalData.cloudReady) {
    finish(getProductsSync(), false)
    return
  }

  var timer = setTimeout(function () {
    finish(getProductsSync(), false)
  }, CALL_TIMEOUT)

  try {
    wx.cloud.callFunction({
      name: 'getProducts',
      data: {},
      success: function (res) {
        clearTimeout(timer)
        var result = res && res.result
        if (result && result.ok && Array.isArray(result.products) && result.products.length) {
          saveCache(result.products)
          finish(mergeWithLocal(result.products), true)
        } else {
          finish(getProductsSync(), false)
        }
      },
      fail: function () {
        clearTimeout(timer)
        finish(getProductsSync(), false)
      }
    })
  } catch (e) {
    clearTimeout(timer)
    finish(getProductsSync(), false)
  }
}

module.exports = {
  getProductsSync: getProductsSync,
  refresh: refresh
}
