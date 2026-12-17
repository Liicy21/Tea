// 本地存储：茶篮 + 收藏，仅存本机，不上传、不需登录。
var CART_KEY = 'qingyun_cart_v1'
var FAV_KEY = 'qingyun_fav_v1'

function read(key) {
  try {
    var v = wx.getStorageSync(key)
    return v || []
  } catch (e) {
    return []
  }
}

function write(key, value) {
  try {
    wx.setStorageSync(key, value)
  } catch (e) {}
}

// 茶篮：数组 [{ id, name, price, weight, image, qty }]
function getCart() { return read(CART_KEY) }

function getCartCount() {
  var cart = getCart()
  var n = 0
  for (var i = 0; i < cart.length; i++) { n += cart[i].qty }
  return n
}

function addToCart(product) {
  var cart = getCart()
  var found = -1
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) { found = i; break }
  }
  if (found >= 0) {
    cart[found].qty = Math.min(99, cart[found].qty + 1)
  } else {
    cart.push({
      id: product.id, name: product.name, price: product.price || 0,
      weight: product.weight || '', image: product.image, qty: 1
    })
  }
  write(CART_KEY, cart)
  return getCartCount()
}

function updateCartQty(id, delta) {
  var cart = getCart()
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += delta
      if (cart[i].qty <= 0) cart.splice(i, 1)
      break
    }
  }
  write(CART_KEY, cart)
  return cart
}

function removeFromCart(id) {
  var cart = getCart().filter(function (item) { return item.id !== id })
  write(CART_KEY, cart)
  return cart
}

function clearCart() { write(CART_KEY, []) }

function cartTotal() {
  var cart = getCart()
  var sum = 0
  for (var i = 0; i < cart.length; i++) { sum += (cart[i].price || 0) * cart[i].qty }
  return sum
}

// 收藏茶叶：数组 [teaId]
function getFavorites() { return read(FAV_KEY) }

function isFavorite(id) {
  return getFavorites().indexOf(id) >= 0
}

function toggleFavorite(id) {
  var favs = getFavorites()
  var idx = favs.indexOf(id)
  if (idx >= 0) { favs.splice(idx, 1) } else { favs.push(id) }
  write(FAV_KEY, favs)
  return favs
}

// 导出茶篮为纯文本清单，供用户发给店主
function exportCartText(siteName) {
  var cart = getCart()
  var lines = []
  lines.push((siteName || '清韵茶庄') + ' · 选茶清单')
  lines.push('日期：' + formatDate(new Date()))
  lines.push('————————')
  for (var i = 0; i < cart.length; i++) {
    var it = cart[i]
    lines.push(it.name + (it.weight ? ' / ' + it.weight : '') + '  ×' + it.qty)
  }
  lines.push('————————')
  lines.push('以上为选茶意向，具体规格与价格请到店确认。')
  lines.push('（本清单由清韵茶庄小程序生成，不含在线支付）')
  return lines.join('\n')
}

function formatDate(d) {
  var y = d.getFullYear()
  var m = ('0' + (d.getMonth() + 1)).slice(-2)
  var day = ('0' + d.getDate()).slice(-2)
  return y + '-' + m + '-' + day
}

module.exports = {
  getCart: getCart,
  getCartCount: getCartCount,
  addToCart: addToCart,
  updateCartQty: updateCartQty,
  removeFromCart: removeFromCart,
  clearCart: clearCart,
  cartTotal: cartTotal,
  getFavorites: getFavorites,
  isFavorite: isFavorite,
  toggleFavorite: toggleFavorite,
  exportCartText: exportCartText
}
