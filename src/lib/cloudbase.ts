import type { Product } from '../data/products'

// 云环境 ID 从构建时环境变量注入；未配置时 fetchCloudProducts 直接跳过，页面回退本地数据。
// 本地真值写在 .env.local（已被 .gitignore 忽略，不会进公开仓库）。
const ENV_ID = (import.meta.env.VITE_CLOUD_ENV_ID as string | undefined) || ''
const REGION = 'ap-shanghai'
// CloudBase 网关只暴露 public schema，清韵的表统一使用 qingyun_ 前缀隔离。
const SCHEMA = 'public'

interface PgError {
  message?: string
}

interface PgResult {
  data: Record<string, unknown>[] | null
  error: PgError | null
}

/**
 * js-sdk 的 rdb 类型按 MySQL 暴露，实际在 PostgreSQL 环境返回 PostgREST 风格的查询构造器。
 * 这里只声明当前用到的链式方法，避免引入整段 SDK 内部类型。
 */
interface PgQuery extends PromiseLike<PgResult> {
  select(columns?: string): PgQuery
  eq(column: string, value: unknown): PgQuery
  order(column: string, options?: { ascending?: boolean }): PgQuery
}

interface PgClient {
  from(table: string): PgQuery
}

interface AuthError {
  message?: string
}

interface CloudbaseAuth {
  hasLoginState(): unknown
  signInAnonymously(): Promise<{ error: AuthError | null }>
}

interface CloudbaseApp {
  auth(options?: { persistence?: string }): CloudbaseAuth
  rdb: unknown
}

const asText = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : '')

let appPromise: Promise<CloudbaseApp> | null = null

const createApp = async (): Promise<CloudbaseApp> => {
  const { default: cloudbase } = await import('@cloudbase/js-sdk')
  return cloudbase.init({ env: ENV_ID, region: REGION }) as unknown as CloudbaseApp
}

const getApp = () => {
  if (!appPromise) {
    appPromise = createApp().catch(error => {
      appPromise = null
      throw error
    })
  }
  return appPromise
}

let clientPromise: Promise<PgClient> | null = null
let anonymousPromise: Promise<void> | null = null

// 产品读取可能并发触发匿名登录，用同一个 Promise 避免重复创建会话。
const ensureAnonymousSession = (auth: CloudbaseAuth): Promise<void> => {
  if (auth.hasLoginState()) return Promise.resolve()
  if (!anonymousPromise) {
    anonymousPromise = auth.signInAnonymously()
      .then(({ error }) => {
        if (error) throw new Error(error.message || '匿名登录失败')
      })
      .finally(() => {
        anonymousPromise = null
      })
  }
  return anonymousPromise
}

const createClient = async (): Promise<PgClient> => {
  const app = await getApp()
  // 未登录时先做匿名登录，云数据库请求才会带上身份凭证；登录态由 SDK 持久化在本地。
  const auth = app.auth({ persistence: 'local' })
  await ensureAnonymousSession(auth)
  return (app.rdb as unknown as (options?: { schema?: string }) => PgClient)({ schema: SCHEMA })
}

const getClient = () => {
  if (!clientPromise) {
    clientPromise = createClient().catch(error => {
      clientPromise = null
      throw error
    })
  }
  return clientPromise
}

const toProduct = (row: Record<string, unknown>): Product | null => {
  const id = asText(row.id)
  const name = asText(row.name)
  const image = asText(row.image)
  const category = row.category === '土特产' ? '土特产' : row.category === '茶叶' ? '茶叶' : null
  if (!id || !name || !image || !category) return null
  return {
    id,
    category,
    name,
    image,
    eyebrow: asText(row.eyebrow),
    description: asText(row.description),
    detail: asText(row.detail),
    price: typeof row.price === 'number' && Number.isFinite(row.price) ? row.price : undefined,
    weight: asText(row.weight) || undefined,
    notes: Array.isArray(row.notes) ? row.notes.filter((note): note is string => typeof note === 'string') : undefined,
    featured: row.featured === true
  }
}

/** 读取 qingyun_products 中已上架的产品；调用方在失败时回退到本地数据。 */
export const fetchCloudProducts = async (): Promise<Product[]> => {
  // 未配置云环境时直接返回空，调用方回退本地数据，避免无谓的初始化与报错噪音。
  if (!ENV_ID) return []
  const client = await getClient()
  const { data, error } = await client
    .from('qingyun_products')
    .select('*')
    .eq('active', true)
    .order('sort_order', { ascending: true })
  if (error) throw new Error(error.message || '读取产品失败')
  return (data ?? []).map(toProduct).filter((product): product is Product => product !== null)
}
