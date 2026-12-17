// 清韵茶庄小程序数据层
// 说明：图片使用本地资源 /images/tea/（JPG 格式，微信真机兼容性最佳），所有资料为展示占位，正式对外前需替换为真实信息。

const IMG = '/images/tea/'

const siteInfo = {
  name: '清韵茶庄',
  nameEn: 'QINGYUN TEA HOUSE',
  region: '广东英德 · 岭南',
  address: '【待补充真实地址】',
  phone: '【待补充联系电话】',
  phoneHref: '',
  wechat: '【待补充微信号】',
  hours: '【待补充营业时间】',
  slogan: '以英德茶为根，收藏岭南日常。'
}

const categories = [
  { label: '茶叶', short: 'TEA / CORE', description: '广东英德红茶与绿茶，是清韵茶庄的核心。', image: IMG + 'tea-red-v2.jpg', tone: 'core' },
  { label: '土特产', short: 'LOCAL / LAND', description: '从岭南日常里，挑选适合佐茶的风物。', image: IMG + 'local-v2.jpg', tone: 'local' }
]

const products = [
  {
    id: 'tea-01', category: '茶叶', name: '英德红茶 · 日常款', eyebrow: 'TEA / RED',
    description: '茶汤红亮，香气温和，适合一日多饮。',
    detail: '产品规格、等级、价格等信息待茶庄确认后补充。此处为展示占位，不代表具体商品承诺。',
    image: IMG + 'tea-red-v2.jpg', featured: true, price: 168, weight: '100g', notes: ['花香', '蜜甜', '醇厚']
  },
  {
    id: 'tea-02', category: '茶叶', name: '英德绿茶 · 清新款', eyebrow: 'TEA / GREEN',
    description: '清爽鲜活，保留岭南山场的轻盈气息。',
    detail: '产品规格、等级、价格等信息待茶庄确认后补充。',
    image: IMG + 'tea-green-v2.jpg', featured: true, price: 128, weight: '80g', notes: ['清爽', '鲜活', '回甘']
  },
  {
    id: 'tea-03', category: '茶叶', name: '英德红茶 · 山雾款', eyebrow: 'TEA / MIST',
    description: '圆润舒展，留下一点山雾与暖木的气息。',
    detail: '产品规格、等级、价格等信息待茶庄确认后补充。',
    image: IMG + 'tea.jpg', price: 98, weight: '75g', notes: ['木香', '甜醇', '耐泡']
  },
  {
    id: 'local-01', category: '土特产', name: '岭南风物 · 时令选', eyebrow: 'LOCAL / 01',
    description: '从家常餐桌出发，记录地方物产的真实风味。',
    detail: '具体品类、产地与供应信息待茶庄确认后补充。',
    image: IMG + 'local-v2.jpg'
  },
  {
    id: 'local-02', category: '土特产', name: '日常佐茶 · 轻食选', eyebrow: 'LOCAL / 02',
    description: '适合与茶相伴的朴素小食与风物。',
    detail: '具体品类与供应信息待茶庄确认后补充。',
    image: IMG + 'local-v2.jpg'
  }
]

const teaTypes = [
  {
    id: 'red', name: '红茶', en: 'BLACK TEA', category: '全发酵茶', fermentation: '全发酵', brewTemp: '90–95℃',
    tagline: '温润、甜醇，一天里大多数时候都合适。',
    features: '以茶多酚氧化为核心工艺，条索肥壮、金毫明显，茶汤红亮。',
    aroma: '甜香、蜜香与花果香。',
    taste: '甜醇、浓厚，刺激感较低，冷后出现浅褐浑浊是正常现象。',
    suitableFor: '喜欢甜醇温和、日常多饮的人；刚开始喝茶的人也容易接受。',
    experience: '入口甜醇，汤感顺滑，香气以蜜甜和花果香为主，温度稍降后甜感更明显。',
    occasions: '早餐后、下午工作间隙，或与朋友慢慢聊天时；也适合刚接触茶的人。',
    image: IMG + 'tea-red-v2.jpg'
  },
  {
    id: 'green', name: '绿茶', en: 'GREEN TEA', category: '不发酵茶', fermentation: '不发酵', brewTemp: '80–85℃',
    tagline: '清鲜、轻盈，留住春天的那口气。',
    features: '以高温杀青定住鲜爽，条索紧结、色泽绿润，不经过发酵。',
    aroma: '清香、嫩栗香，清新自然。',
    taste: '鲜爽、清甜，久泡或水温过高容易苦涩。',
    suitableFor: '喜欢清爽鲜感、口味偏清淡的人；初次尝试绿茶的人。',
    experience: '鲜爽清甜，香气轻扬，水温合适时回甘快；久泡或水温过高会显苦涩。',
    occasions: '饭后解腻、办公室淡泡慢饮，或天气偏暖时喝。',
    image: IMG + 'tea-green-v2.jpg'
  },
  {
    id: 'oolong', name: '乌龙茶', en: 'OOLONG TEA', category: '半发酵茶', fermentation: '半发酵', brewTemp: '95–100℃',
    tagline: '香气高扬，层次最多的一类茶。',
    features: '做青工艺让叶片边缘轻微氧化，形成花香与果香，发酵度跨度大。',
    aroma: '花香、果香高扬，部分带有焙火香。',
    taste: '香气层次丰富，回甘明显；焙火型更醇厚、耐泡。',
    suitableFor: '喜欢香气层次、愿意慢慢比较的人；有饮茶习惯的人。',
    experience: '花香、果香层次分明，回甘明显，耐泡度高；焙火型更醇厚。',
    occasions: '搭配点心、朋友对饮，或想慢慢比较香气变化时。',
    image: IMG + 'tea.jpg'
  },
  {
    id: 'white', name: '白茶', en: 'WHITE TEA', category: '微发酵茶', fermentation: '微发酵', brewTemp: '90–95℃',
    tagline: '工艺最简，清甜柔和，也适合慢慢存放。',
    features: '不炒不揉，以萎凋和干燥为主，尽量保留芽叶的自然形态。',
    aroma: '毫香、花香，清雅。',
    taste: '清甜、柔和，汤感细腻；存放后可能更醇厚。',
    suitableFor: '偏好清淡柔和、低刺激口感的人；也适合隔年对比风味变化。',
    experience: '清甜柔和，汤感细腻，刺激感较低；存放后可能更醇厚。',
    occasions: '喜欢淡茶的人日常慢饮，或安静独处时喝。',
    image: IMG + 'tea-table-v2.jpg'
  },
  {
    id: 'dark', name: '黑茶', en: 'DARK TEA', category: '后发酵茶', fermentation: '后发酵', brewTemp: '95–100℃',
    tagline: '醇厚顺滑，适合慢慢喝，也可以煮。',
    features: '渥堆发酵让茶叶形成陈香与醇厚汤感，常见散茶与紧压茶。',
    aroma: '陈香、木香，部分带有菌花香。',
    taste: '醇厚、顺滑，刺激感低，回甜明显。',
    suitableFor: '喜欢醇厚顺滑、耐泡的人；有饭后饮茶习惯的人。',
    experience: '醇厚顺滑，滋味稳定，耐泡，也可以煮饮；陈香和木香较明显。',
    occasions: '搭配口味较重的餐食，或天气偏凉时慢慢喝。',
    image: IMG + 'hero-v2.jpg'
  }
]

const dailyPreferences = [
  {
    id: 'fresh', title: '喜欢清爽', profile: '香气清扬、入口轻快。',
    teas: [
      { teaId: 'green', reason: '鲜爽度高，低温短泡时最接近“清爽”的体验。' },
      { teaId: 'white', reason: '清甜柔和，刺激感低，适合不喜欢苦涩的人。' }
    ],
    tip: '从 80–85℃、少投茶、快出汤开始，清爽感会更明显。'
  },
  {
    id: 'mellow', title: '喜欢醇厚', profile: '汤感厚、甜度高、刺激低。',
    teas: [
      { teaId: 'red', reason: '甜醇浓厚，香气温暖，接受度很高。' },
      { teaId: 'dark', reason: '汤感稠滑、陈香明显，适合慢慢喝。' }
    ],
    tip: '适当增加投茶量、延长几秒出汤时间，但不要用浓苦代替醇厚。'
  },
  {
    id: 'light', title: '喜欢清淡', profile: '不喜欢苦涩与强刺激。',
    teas: [
      { teaId: 'white', reason: '本身滋味柔和，淡泡也不至于寡淡。' },
      { teaId: 'green', reason: '减少投茶量、降低水温后，清甜感突出。' }
    ],
    tip: '先减少投茶量，再微调水温；不要只靠延长浸泡时间。'
  },
  {
    id: 'beginner', title: '刚开始喝茶', profile: '希望第一杯就好喝、不踩雷。',
    teas: [
      { teaId: 'red', reason: '苦涩度相对低，甜香容易感知，容错率高。' },
      { teaId: 'white', reason: '清甜柔和，即使泡得稍久也不容易难喝。' }
    ],
    tip: '先固定 3g / 150ml / 90℃ / 30 秒，再慢慢调整，比频繁换茶更容易找到口味。'
  }
]

const giftScenarios = [
  {
    id: 'friend', title: '送朋友', subtitle: '轻松、好喝、没有负担', teas: ['red', 'green', 'white'],
    teaReasons: { red: '甜醇温和，第一次喝也容易接受。', green: '清爽鲜感，适合日常轻松喝。', white: '清甜柔和，口味不挑人。' },
    reasons: ['朋友之间更看重“愿意一起喝”，风味容易接受比名头重要。', '红茶甜醇、绿茶清爽、白茶柔和，日常冲泡门槛都不高。', '小规格包装方便尝鲜，也适合放在家里或办公室。'],
    cautions: ['先确认对方平时喝不喝茶，避免送了自己喜欢、对方却不喝的类型。', '不必追求高价与复杂包装，口味合适比价格更重要。', '对方若对咖啡因敏感，可提醒控制浓度与饮用时间。'],
    packaging: '简洁但体面的纸盒、双罐装或独立小袋都可以，避免过度包装。',
    budget: { low: '200 元以内：小规格单款，或两款小罐组合。', mid: '200–500 元：双拼礼盒或精装单罐，附一张手写卡片。', high: '500 元以上：朋友之间不必刻意拉高预算，除非对方有明确偏好。' }
  },
  {
    id: 'elder', title: '送长辈', subtitle: '温和、稳重、方便日常', teas: ['red', 'white', 'dark'],
    teaReasons: { red: '温润甜醇，冲泡简单，日常接受度高。', white: '清淡柔和，刺激感较低。', dark: '醇厚耐泡，适合已有饮茶习惯的人。' },
    reasons: ['红茶与白茶滋味温和、刺激感较低，日常接受度高。', '黑茶醇厚耐泡，适合有长期饮茶习惯的长辈。', '风味稳定、冲泡简单的茶，比强调稀有度更实用。'],
    cautions: ['不要以“养生”“调理”作为送礼理由，也不要把茶与治疗疾病联系起来。', '长辈若睡眠敏感或对咖啡因敏感，可提醒上午饮用、泡淡一些。', '先了解对方原有饮茶习惯，顺着习惯选更合适。', '确认生产日期、保质期与储存方式，避免送存放太久的茶。'],
    packaging: '稳重的双罐装或硬质礼盒，配色克制、字体清楚，罐口容易开启。',
    budget: { low: '200 元以内：100g 左右的红茶或白茶，简装即可。', mid: '200–500 元：双罐礼盒或红茶、白茶组合，注意密封性。', high: '500 元以上：更应关注茶叶来源与品质，先试喝再决定。' }
  },
  {
    id: 'leader', title: '送领导', subtitle: '得体、有质感、不过分张扬', teas: ['red', 'oolong', 'dark'],
    teaReasons: { red: '风味稳定、辨识度高，商务场合较稳妥。', oolong: '香气有层次，适合愿意慢慢品饮的人。', dark: '醇厚有文化感，建议先确认对方口味。' },
    reasons: ['红茶风味稳定、辨识度高，是商务场合较稳妥的选择。', '乌龙茶香气有层次，适合愿意慢慢品饮的人。', '黑茶与紧压茶有文化感，但需确认对方是否习惯这类风味。'],
    cautions: ['商务送礼重在得体，不必强调价格，也不要使用夸张宣传语。', '不确定对方口味时，优先选甜醇温和的红茶。', '注意包装上的品牌信息是否清晰，避免来源不明的产品。', '遵守对方单位与行业的收礼规范。'],
    packaging: '硬质礼盒、简洁的品牌信息、克制的配色，避免大面积烫金与复杂结构。',
    budget: { low: '200 元以内：品质清楚的小规格单罐更自然。', mid: '200–500 元：单款精品或双拼礼盒，重点看完整度与质感。', high: '500 元以上：适合正式场合，但仍以茶叶品质为核心。' }
  },
  {
    id: 'client', title: '送客户', subtitle: '正式、有地域辨识度', teas: ['red', 'oolong', 'dark'],
    teaReasons: { red: '英德地域特色清楚，口味接受度高。', oolong: '礼盒质感较强，适合正式商务往来。', dark: '醇厚耐存，适合批量礼赠。' },
    reasons: ['英德红茶带有清晰的广东地域特色，适合作为地方礼品。', '红茶接受度高，适合不确定客户口味时的批量赠送。', '乌龙与黑茶礼盒质感较强，适合更正式的商务往来。'],
    cautions: ['批量赠送前先确认数量、配送时间与包装统一性。', '注意客户所在单位的收礼规定，避免造成对方困扰。', '不要在礼盒上印制未经确认的荣誉、认证或“特供”字样。', '确认发票、售后与破损补寄方式。'],
    packaging: '统一视觉的地域特色礼盒，结构牢固、便于运输。',
    budget: { low: '200 元以内：适合数量较多的伴手礼，选小规格红茶。', mid: '200–500 元：双罐礼盒或红茶加地方风物组合。', high: '500 元以上：先确认茶叶来源与品质，再考虑包装规格。' }
  },
  {
    id: 'teacher-colleague', title: '送老师或同事', subtitle: '清雅、轻量、有心意', teas: ['red', 'white', 'green'],
    teaReasons: { red: '甜醇不挑人，办公室冲泡也方便。', white: '清甜清雅，整体负担较轻。', green: '清爽鲜亮，适合日常饮用。' },
    reasons: ['老师与同事的饮茶习惯差异较大，风味温和的茶更不容易出错。', '红茶甜醇、白茶清甜、绿茶清爽，整体气质清雅。', '小规格包装方便放在办公室，也不会占用太多空间。'],
    cautions: ['不要把“润喉”“护嗓”等说法当作卖点，茶是饮品，不是保健品。', '礼物不宜过于贵重，避免让对方产生回礼压力。', '先观察对方平时喝什么；不确定时选小规格更稳妥。', '附一张简短的手写卡片，比复杂包装更合适。'],
    packaging: '清雅的纸盒或双罐装，独立小袋也合适，避免夸张装饰。',
    budget: { low: '200 元以内：小规格红茶或白茶，简装加一张卡片。', mid: '200–500 元：双罐礼盒，选择风味稳定、信息清楚的茶品。', high: '500 元以上：通常没有必要，心意与分寸比价格更重要。' }
  }
]

const brewSpecs = [
  {
    id: 'red', name: '英德红茶', en: 'YINGDE BLACK TEA', leaf: '3g', waterMl: 150, temp: '90–95℃',
    vessel: '盖碗或瓷壶', firstSteep: '20–30 秒', laterSteep: '每泡 +10–15 秒',
    rinse: '通常不洗茶；紧结茶可快速润茶 3–5 秒', steepCount: '4–5 泡',
    beginnerMistake: '用 100℃ 沸水长时间闷泡，甜香会被苦涩盖住。',
    steps: ['温杯：热水烫洗盖碗或瓷壶，倒掉水。', '投茶：150ml 水配约 3g 干茶。', '注水：水烧开后开盖稍晾，约 90–95℃（以温度计为准），沿碗壁注入。', '出汤：首泡 20–30 秒，一次沥干。', '续泡：每泡增加 10–15 秒，滋味变淡后换茶。']
  },
  {
    id: 'green', name: '英德绿茶', en: 'YINGDE GREEN TEA', leaf: '3g', waterMl: 150, temp: '80–85℃',
    vessel: '玻璃杯或盖碗', firstSteep: '60–90 秒（玻璃杯）', laterSteep: '续水 30–45 秒；盖碗 +5–10 秒',
    rinse: '细嫩绿茶通常不洗茶，第一泡就是主要香气来源', steepCount: '2–4 泡',
    beginnerMistake: '用刚烧开的沸水直冲，或把茶叶长时间闷在保温杯里。',
    steps: ['温杯：热水温润玻璃杯或盖碗。', '投茶：150ml 水配约 3g 干茶。', '注水：水烧开后开盖稍晾，约 80–85℃（以温度计为准），先注 1/3 再注满。', '品饮：玻璃杯泡 60–90 秒，喝至剩 1/3 再续水。', '续水：盖碗每泡增加 5–10 秒，快速出汤。']
  },
  {
    id: 'oolong', name: '乌龙茶', en: 'OOLONG TEA', leaf: '5–7g', waterMl: 110, temp: '95–100℃',
    vessel: '盖碗或紫砂壶', firstSteep: '10–20 秒', laterSteep: '每泡 +5–10 秒',
    rinse: '可做 5 秒左右的温润泡，帮助紧结茶叶舒展', steepCount: '6–8 泡',
    beginnerMistake: '投茶太少或出汤太慢，前几泡过浓、后几泡突然变淡。',
    steps: ['温杯：热水烫洗盖碗或紫砂壶。', '投茶：110ml 水配 5–7g 干茶，可先快速润茶 5 秒。', '注水：95–100℃ 高冲注水，让茶叶舒展。', '出汤：首泡 10–20 秒，之后每泡增加 5–10 秒。', '续泡：保持快出汤，可冲泡 6–8 次。']
  },
  {
    id: 'white', name: '白茶', en: 'WHITE TEA', leaf: '4–5g', waterMl: 200, temp: '90–95℃',
    vessel: '盖碗或玻璃杯', firstSteep: '45–60 秒', laterSteep: '每泡 +10–20 秒',
    rinse: '新白茶通常不洗；老白茶、紧压茶可快速润茶一次', steepCount: '5–7 泡',
    beginnerMistake: '水温太低、时间太短，茶汤寡淡；或长时间闷泡。',
    steps: ['温杯：热水温润盖碗或玻璃杯。', '投茶：200ml 水配 4–5g 干茶。', '注水：90–95℃，沿杯壁缓慢注水。', '出汤：新白茶首泡 45–60 秒；老白茶可快速润茶一次。', '续泡：每泡增加 10–20 秒，粗老白茶可转煮饮。']
  },
  {
    id: 'dark', name: '黑茶', en: 'DARK TEA', leaf: '5–7g', waterMl: 150, temp: '95–100℃',
    vessel: '盖碗或茶壶', firstSteep: '10–20 秒（润茶后）', laterSteep: '每泡 +5–10 秒',
    rinse: '建议润茶 1 次，紧压茶可快速润茶 1–2 次', steepCount: '8 泡以上',
    beginnerMistake: '把洗茶当成“洗掉农残”而反复久洗，反而损失风味。',
    steps: ['温杯：热水烫洗盖碗或茶壶。', '投茶：150ml 水配 5–7g 干茶，紧压茶先撬散。', '润茶：快速注水润茶 1 次，随即倒掉。', '出汤：再次注水，首泡 10–20 秒出汤。', '续泡：每泡增加 5–10 秒，后段可延长或煮饮。']
  }
]

const dailyPreferencesSimple = dailyPreferences.map(function (p) {
  return {
    id: p.id, title: p.title, profile: p.profile, tip: p.tip,
    teas: p.teas.map(function (t) {
      var tea = teaTypes.filter(function (x) { return x.id === t.teaId })[0]
      return { teaId: t.teaId, teaName: tea ? tea.name : t.teaId, reason: t.reason }
    })
  }
})

var teaNameMap = {}
teaTypes.forEach(function (t) { teaNameMap[t.id] = t.name })

function getTeaName(id) { return teaNameMap[id] || id }

module.exports = {
  IMG: IMG,
  siteInfo: siteInfo,
  categories: categories,
  products: products,
  teaTypes: teaTypes,
  dailyPreferences: dailyPreferencesSimple,
  giftScenarios: giftScenarios,
  brewSpecs: brewSpecs,
  getTeaName: getTeaName,
  teaContentNote: '茶是日常饮品，不替代药物。咖啡因含量会因茶类、品种、工艺与冲泡方式而变化，孕妇、儿童、睡眠敏感者与咖啡因敏感者请控制浓度与饮用时间。',
  giftDisclaimer: '推荐只针对茶类与选购思路，不代表清韵茶庄当前在售的具体商品。实际名称、规格与价格，请以门店信息为准。',
  brewDisclaimer: '以上参数为品类参考值，会因茶叶品种、嫩度、形态与个人口味而变化，不是所有同类茶叶通用的绝对标准。英德红茶、英德绿茶的具体产品参数待茶庄确认。'
}
