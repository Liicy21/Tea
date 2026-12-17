import { computed, ref } from 'vue'
import type { Product } from '../data/products'
import { products } from './useProducts'

const STORAGE_KEY = 'qingyun-tea:cart:v1'
const MAX_QTY = 99

interface StoredCartItem {
  productId: string
  qty: number
}

const isCartProduct = (id: string) =>
  products.value.some(product => product.id === id)

const readStored = (): StoredCartItem[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item): item is StoredCartItem => {
        if (!item || typeof item !== 'object') return false
        const candidate = item as Partial<StoredCartItem>
        return typeof candidate.productId === 'string' && isCartProduct(candidate.productId) && typeof candidate.qty === 'number' && candidate.qty > 0
      })
      .map(item => ({ productId: item.productId, qty: Math.min(MAX_QTY, Math.round(item.qty)) }))
  } catch {
    return []
  }
}

const items = ref<StoredCartItem[]>(readStored())

const persist = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  } catch {
    // 本地存储不可用时，茶篮仅在当前页面会话中生效。
  }
}

const addToCart = (product: Product, qty = 1) => {
  const current = items.value.find(item => item.productId === product.id)
  if (current) {
    current.qty = Math.min(MAX_QTY, current.qty + qty)
  } else {
    items.value = [...items.value, { productId: product.id, qty: Math.min(MAX_QTY, Math.max(1, qty)) }]
  }
  persist()
}

const increment = (productId: string) => {
  const item = items.value.find(entry => entry.productId === productId)
  if (!item) return
  item.qty = Math.min(MAX_QTY, item.qty + 1)
  persist()
}

const decrement = (productId: string) => {
  const item = items.value.find(entry => entry.productId === productId)
  if (!item) return
  item.qty = Math.max(1, item.qty - 1)
  persist()
}

const removeFromCart = (productId: string) => {
  items.value = items.value.filter(entry => entry.productId !== productId)
  persist()
}

const lines = computed(() => items.value.flatMap(item => {
  const product = products.value.find(entry => entry.id === item.productId)
  if (!product) return []
  return [{ product, qty: item.qty }]
}))

const count = computed(() => lines.value.reduce((total, line) => total + line.qty, 0))
const lineCount = computed(() => lines.value.length)

export const useCart = () => ({
  items,
  lines,
  count,
  lineCount,
  addToCart,
  increment,
  decrement,
  removeFromCart
})
