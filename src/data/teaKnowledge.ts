export interface TeaType {
  id: string
  name: string
  en: string
  category: string
  fermentation: string
  brewTemp: string
  tagline: string
  features: string
  aroma: string
  taste: string
  suitableFor: string
  experience: string
  occasions: string
  image: string
}

export const teaTypes: TeaType[] = [
  {
    id: 'red',
    name: '红茶',
    en: 'BLACK TEA',
    category: '全发酵茶',
    fermentation: '全发酵',
    brewTemp: '90–95℃',
    tagline: '温润、甜醇，一天里大多数时候都合适。',
    features: '以茶多酚氧化为核心工艺，条索肥壮、金毫明显，茶汤红亮。',
    aroma: '甜香、蜜香与花果香。',
    taste: '甜醇、浓厚，刺激感较低，冷后出现浅褐浑浊是正常现象。',
    suitableFor: '喜欢甜醇温和、日常多饮的人；刚开始喝茶的人也容易接受。',
    experience: '入口甜醇，汤感顺滑，香气以蜜甜和花果香为主，温度稍降后甜感更明显。',
    occasions: '早餐后、下午工作间隙，或与朋友慢慢聊天时；也适合刚接触茶的人。',
    image: '/images/tea-red-v2.webp'
  },
  {
    id: 'green',
    name: '绿茶',
    en: 'GREEN TEA',
    category: '不发酵茶',
    fermentation: '不发酵',
    brewTemp: '80–85℃',
    tagline: '清鲜、轻盈，留住春天的那口气。',
    features: '以高温杀青定住鲜爽，条索紧结、色泽绿润，不经过发酵。',
    aroma: '清香、嫩栗香，清新自然。',
    taste: '鲜爽、清甜，久泡或水温过高容易苦涩。',
    suitableFor: '喜欢清爽鲜感、口味偏清淡的人；初次尝试绿茶的人。',
    experience: '鲜爽清甜，香气轻扬，水温合适时回甘快；久泡或水温过高会显苦涩。',
    occasions: '饭后解腻、办公室淡泡慢饮，或天气偏暖时喝。',
    image: '/images/tea-green-v2.webp'
  },
  {
    id: 'oolong',
    name: '乌龙茶',
    en: 'OOLONG TEA',
    category: '半发酵茶',
    fermentation: '半发酵',
    brewTemp: '95–100℃',
    tagline: '香气高扬，层次最多的一类茶。',
    features: '做青工艺让叶片边缘轻微氧化，形成花香与果香，发酵度跨度大。',
    aroma: '花香、果香高扬，部分带有焙火香。',
    taste: '香气层次丰富，回甘明显；焙火型更醇厚、耐泡。',
    suitableFor: '喜欢香气层次、愿意慢慢比较的人；有饮茶习惯的人。',
    experience: '花香、果香层次分明，回甘明显，耐泡度高；焙火型更醇厚。',
    occasions: '搭配点心、朋友对饮，或想慢慢比较香气变化时。',
    image: '/images/tea.webp'
  },
  {
    id: 'white',
    name: '白茶',
    en: 'WHITE TEA',
    category: '微发酵茶',
    fermentation: '微发酵',
    brewTemp: '90–95℃',
    tagline: '工艺最简，清甜柔和，也适合慢慢存放。',
    features: '不炒不揉，以萎凋和干燥为主，尽量保留芽叶的自然形态。',
    aroma: '毫香、花香，清雅。',
    taste: '清甜、柔和，汤感细腻；存放后可能更醇厚。',
    suitableFor: '偏好清淡柔和、低刺激口感的人；也适合隔年对比风味变化。',
    experience: '清甜柔和，汤感细腻，刺激感较低；存放后可能更醇厚。',
    occasions: '喜欢淡茶的人日常慢饮，或安静独处时喝。',
    image: '/images/tea-table-v2.webp'
  },
  {
    id: 'dark',
    name: '黑茶',
    en: 'DARK TEA',
    category: '后发酵茶',
    fermentation: '后发酵',
    brewTemp: '95–100℃',
    tagline: '醇厚顺滑，适合慢慢喝，也可以煮。',
    features: '渥堆发酵让茶叶形成陈香与醇厚汤感，常见散茶与紧压茶。',
    aroma: '陈香、木香，部分带有菌花香。',
    taste: '醇厚、顺滑，刺激感低，回甜明显。',
    suitableFor: '喜欢醇厚顺滑、耐泡的人；有饭后饮茶习惯的人。',
    experience: '醇厚顺滑，滋味稳定，耐泡，也可以煮饮；陈香和木香较明显。',
    occasions: '搭配口味较重的餐食，或天气偏凉时慢慢喝。',
    image: '/images/hero-v2.webp'
  }
]

export const getTeaName = (id: string) => teaTypes.find(tea => tea.id === id)?.name ?? id

export const getTeaLabel = (id: string) => {
  if (id === 'red') return '英德红茶'
  if (id === 'green') return '英德绿茶'
  return getTeaName(id)
}

export interface DailyPreference {
  id: string
  title: string
  profile: string
  teas: { teaId: string; reason: string }[]
  tip: string
}

export const dailyPreferences: DailyPreference[] = [
  {
    id: 'fresh',
    title: '喜欢清爽',
    profile: '香气清扬、入口轻快。',
    teas: [
      { teaId: 'green', reason: '鲜爽度高，低温短泡时最接近“清爽”的体验。' },
      { teaId: 'white', reason: '清甜柔和，刺激感低，适合不喜欢苦涩的人。' }
    ],
    tip: '从 80–85℃、少投茶、快出汤开始，清爽感会更明显。'
  },
  {
    id: 'mellow',
    title: '喜欢醇厚',
    profile: '汤感厚、甜度高、刺激低。',
    teas: [
      { teaId: 'red', reason: '甜醇浓厚，香气温暖，接受度很高。' },
      { teaId: 'dark', reason: '汤感稠滑、陈香明显，适合慢慢喝。' }
    ],
    tip: '适当增加投茶量、延长几秒出汤时间，但不要用浓苦代替醇厚。'
  },
  {
    id: 'light',
    title: '喜欢清淡',
    profile: '不喜欢苦涩与强刺激。',
    teas: [
      { teaId: 'white', reason: '本身滋味柔和，淡泡也不至于寡淡。' },
      { teaId: 'green', reason: '减少投茶量、降低水温后，清甜感突出。' }
    ],
    tip: '先减少投茶量，再微调水温；不要只靠延长浸泡时间。'
  },
  {
    id: 'beginner',
    title: '刚开始喝茶',
    profile: '希望第一杯就好喝、不踩雷。',
    teas: [
      { teaId: 'red', reason: '苦涩度相对低，甜香容易感知，容错率高。' },
      { teaId: 'white', reason: '清甜柔和，即使泡得稍久也不容易难喝。' }
    ],
    tip: '先固定 3g / 150ml / 90℃ / 30 秒，再慢慢调整，比频繁换茶更容易找到口味。'
  }
]

export const teaContentNote = '茶是日常饮品，不替代药物。咖啡因含量会因茶类、品种、工艺与冲泡方式而变化，孕妇、儿童、睡眠敏感者与咖啡因敏感者请控制浓度与饮用时间。'
