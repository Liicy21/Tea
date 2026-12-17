import { computed, ref } from 'vue'
import { categories, products as localProducts, type Product } from '../data/products'
import { fetchCloudProducts } from '../lib/cloudbase'

// 默认先用本地数据渲染，云端读取成功后整体替换；网络异常时页面仍可用。
export const products = ref<Product[]>(localProducts)
const source = ref<'local' | 'cloud'>('local')
const loading = ref(false)

let pending: Promise<void> | null = null

export const loadProducts = () => {
  if (pending) return pending
  loading.value = true
  pending = fetchCloudProducts()
    .then(rows => {
      if (!rows.length) return
      products.value = rows
      source.value = 'cloud'
    })
    .catch(error => {
      console.warn('[qingyun] CloudBase 产品读取失败，继续使用本地数据。', error)
    })
    .finally(() => {
      loading.value = false
    })
  return pending
}

export const teaProducts = computed(() => products.value)

loadProducts()

export const useProducts = () => ({ products, teaProducts, categories, source, loading, loadProducts })
