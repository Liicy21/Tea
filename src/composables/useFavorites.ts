import { computed, ref } from 'vue'
import { teaTypes, type TeaType } from '../data/teaKnowledge'

const STORAGE_KEY = 'qingyun-tea:favorites:v1'
const validIds = new Set(teaTypes.map(tea => tea.id))

const readStored = (): string[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id))
  } catch {
    return []
  }
}

const favoriteIds = ref<string[]>(readStored())

const persist = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
  } catch {
    // 本地存储不可用时，收藏仅在当前页面会话中生效。
  }
}

const removeFavorite = (teaId: string) => {
  favoriteIds.value = favoriteIds.value.filter(id => id !== teaId)
  persist()
}

const toggleFavorite = (teaId: string) => {
  if (!validIds.has(teaId)) return
  if (favoriteIds.value.includes(teaId)) removeFavorite(teaId)
  else {
    favoriteIds.value = [teaId, ...favoriteIds.value]
    persist()
  }
}

const favorites = computed<TeaType[]>(() =>
  favoriteIds.value
    .map(id => teaTypes.find(tea => tea.id === id))
    .filter((tea): tea is TeaType => Boolean(tea))
)

export const useFavorites = () => ({
  favoriteIds,
  favorites,
  count: computed(() => favorites.value.length),
  isFavorite: (teaId: string) => favoriteIds.value.includes(teaId),
  toggleFavorite,
  removeFavorite
})
