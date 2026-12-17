// 云函数 getProducts
// 读取网站共用的 CloudBase 数据表 qingyun_products，返回给小程序。
// 数据源与网站 src/lib/cloudbase.ts 一致：schema public 的 qingyun_products 表。
// 若读取失败，返回空数组，客户端会自动回退到本地内置数据。
// 注意：云环境 ID 不写死在代码里，部署时在云函数环境变量 CLOUD_ENV_ID 中配置。
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const APP_ENV = process.env.CLOUD_ENV_ID || ''
const REGION = 'ap-shanghai'
const SCHEMA = 'public'

const text = (v) => (typeof v === 'string' && v.trim() ? v.trim() : '')

exports.main = async () => {
  try {
    let nodeSdk
    try {
      nodeSdk = require('@cloudbase/node-sdk')
    } catch (e) {
      return { ok: false, products: [], reason: 'node-sdk 未安装' }
    }

    const app = nodeSdk.init({ env: APP_ENV, region: REGION })
    const db = app.rdb({ schema: SCHEMA })
    const res = await db
      .from('qingyun_products')
      .select('*')
      .eq('active', true)
      .order('sort_order', { ascending: true })

    if (res.error) {
      return { ok: false, products: [], reason: res.error.message || '读取失败' }
    }

    const products = (res.data || [])
      .map((row) => ({
        id: text(row.id),
        name: text(row.name),
        category: row.category === '茶叶' || row.category === '土特产' ? row.category : '茶叶',
        eyebrow: text(row.eyebrow),
        description: text(row.description),
        detail: text(row.detail),
        price: typeof row.price === 'number' && isFinite(row.price) ? row.price : undefined,
        weight: text(row.weight) || undefined,
        notes: Array.isArray(row.notes) ? row.notes.filter((n) => typeof n === 'string') : undefined,
        featured: row.featured === true,
        image: text(row.image),
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 999
      }))
      .filter((p) => p.id && p.name)

    return { ok: true, products }
  } catch (e) {
    return { ok: false, products: [], reason: (e && e.message) || '未知错误' }
  }
}
