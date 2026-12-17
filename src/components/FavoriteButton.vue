<script setup lang="ts">
import { computed } from 'vue'
import { useFavorites } from '../composables/useFavorites'

const props = withDefaults(defineProps<{ teaId: string; label?: boolean }>(), { label: false })
const { isFavorite, toggleFavorite } = useFavorites()
const active = computed(() => isFavorite(props.teaId))
</script>

<template>
  <button
    type="button"
    class="favorite-button"
    :class="{ 'is-favorite': active, 'favorite-button--label': label }"
    :aria-pressed="active"
    :aria-label="active ? '取消收藏茶知识' : '收藏茶知识（不会加入茶篮）'"
    title="收藏只记录茶知识，不会加入茶篮"
    @click="toggleFavorite(teaId)"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.6C9.6 18.8 4.6 15.2 4.6 10.7A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.4 2.7c0 4.5-5 8.1-7.4 9.9Z" />
    </svg>
    <span v-if="label">{{ active ? '已收藏' : '收藏' }}</span>
  </button>
</template>
