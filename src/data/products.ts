export type Category = '茶叶' | '土特产'

export interface Product {
  id: string
  category: Category
  name: string
  eyebrow: string
  description: string
  detail: string
  image: string
  note?: string
  featured?: boolean
  price?: number
  weight?: string
  notes?: string[]
}

export const categories: { label: Category; short: string; description: string; image: string; tone: string }[] = [
  { label: '茶叶', short: 'TEA / CORE', description: '广东英德红茶与绿茶，是清韵茶庄的核心。', image: '/images/tea-red-v2.webp', tone: 'core' },
  { label: '土特产', short: 'LOCAL / LAND', description: '从岭南日常里，挑选适合佐茶的风物。', image: '/images/local-v2.webp', tone: 'local' }
]

export const products: Product[] = [
  {
    id: 'tea-01',
    category: '茶叶',
    name: '英德红茶 · 日常款',
    eyebrow: 'TEA / RED',
    description: '茶汤红亮，香气温和，适合一日多饮。',
    detail: '产品规格、等级、价格等信息待茶庄确认后补充。此处为展示占位，不代表具体商品承诺。',
    image: '/images/tea-red-v2.webp',
    featured: true,
    price: 168,
    weight: '100g',
    notes: ['花香', '蜜甜', '醇厚']
  },
  {
    id: 'tea-02',
    category: '茶叶',
    name: '英德绿茶 · 清新款',
    eyebrow: 'TEA / GREEN',
    description: '清爽鲜活，保留岭南山场的轻盈气息。',
    detail: '产品规格、等级、价格等信息待茶庄确认后补充。',
    image: '/images/tea-green-v2.webp',
    featured: true,
    price: 128,
    weight: '80g',
    notes: ['清爽', '鲜活', '回甘']
  },
  {
    id: 'tea-03',
    category: '茶叶',
    name: '英德红茶 · 山雾款',
    eyebrow: 'TEA / MIST',
    description: '圆润舒展，留下一点山雾与暖木的气息。',
    detail: '产品规格、等级、价格等信息待茶庄确认后补充。',
    image: '/images/tea.webp',
    price: 98,
    weight: '75g',
    notes: ['木香', '甜醇', '耐泡']
  },
  { id: 'local-01', category: '土特产', name: '岭南风物 · 时令选', eyebrow: 'LOCAL / 01', description: '从家常餐桌出发，记录地方物产的真实风味。', detail: '具体品类、产地与供应信息待茶庄确认后补充。', image: '/images/local-v2.webp' },
  { id: 'local-02', category: '土特产', name: '日常佐茶 · 轻食选', eyebrow: 'LOCAL / 02', description: '适合与茶相伴的朴素小食与风物。', detail: '具体品类与供应信息待茶庄确认后补充。', image: '/images/local-v2.webp' }
]

export const teaProducts = products.filter(product => product.price)
