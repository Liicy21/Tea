export interface BrewSpec {
  id: string
  name: string
  en: string
  leafMin: number
  leafMax: number
  waterMl: number
  tempMin: number
  tempMax: number
  vessel: string
  firstSteep: string
  laterSteep: string
  rinse: string
  steepCount: string
  beginnerMistake: string
  steps: string[]
}

export const brewSpecs: BrewSpec[] = [
  {
    id: 'red',
    name: '英德红茶',
    en: 'YINGDE BLACK TEA',
    leafMin: 3,
    leafMax: 3,
    waterMl: 150,
    tempMin: 90,
    tempMax: 95,
    vessel: '盖碗或瓷壶',
    firstSteep: '20–30 秒',
    laterSteep: '每泡 +10–15 秒',
    rinse: '通常不洗茶；紧结茶可快速润茶 3–5 秒',
    steepCount: '4–5 泡',
    beginnerMistake: '用 100℃ 沸水长时间闷泡，甜香会被苦涩盖住。',
    steps: [
      '温杯：热水烫洗盖碗或瓷壶，倒掉水。',
      '投茶：150ml 水配约 3g 干茶。',
      '注水：水烧开后开盖稍晾，约 90–95℃（以温度计为准），沿碗壁注入。',
      '出汤：首泡 20–30 秒，一次沥干。',
      '续泡：每泡增加 10–15 秒，滋味变淡后换茶。'
    ]
  },
  {
    id: 'green',
    name: '英德绿茶',
    en: 'YINGDE GREEN TEA',
    leafMin: 3,
    leafMax: 3,
    waterMl: 150,
    tempMin: 80,
    tempMax: 85,
    vessel: '玻璃杯或盖碗',
    firstSteep: '60–90 秒（玻璃杯）',
    laterSteep: '续水 30–45 秒；盖碗 +5–10 秒',
    rinse: '细嫩绿茶通常不洗茶，第一泡就是主要香气来源',
    steepCount: '2–4 泡',
    beginnerMistake: '用刚烧开的沸水直冲，或把茶叶长时间闷在保温杯里。',
    steps: [
      '温杯：热水温润玻璃杯或盖碗。',
      '投茶：150ml 水配约 3g 干茶。',
      '注水：水烧开后开盖稍晾，约 80–85℃（以温度计为准），先注 1/3 再注满。',
      '品饮：玻璃杯泡 60–90 秒，喝至剩 1/3 再续水。',
      '续水：盖碗每泡增加 5–10 秒，快速出汤。'
    ]
  },
  {
    id: 'oolong',
    name: '乌龙茶',
    en: 'OOLONG TEA',
    leafMin: 5,
    leafMax: 7,
    waterMl: 110,
    tempMin: 95,
    tempMax: 100,
    vessel: '盖碗或紫砂壶',
    firstSteep: '10–20 秒',
    laterSteep: '每泡 +5–10 秒',
    rinse: '可做 5 秒左右的温润泡，帮助紧结茶叶舒展',
    steepCount: '6–8 泡',
    beginnerMistake: '投茶太少或出汤太慢，前几泡过浓、后几泡突然变淡。',
    steps: [
      '温杯：热水烫洗盖碗或紫砂壶。',
      '投茶：110ml 水配 5–7g 干茶，可先快速润茶 5 秒。',
      '注水：95–100℃ 高冲注水，让茶叶舒展。',
      '出汤：首泡 10–20 秒，之后每泡增加 5–10 秒。',
      '续泡：保持快出汤，可冲泡 6–8 次。'
    ]
  },
  {
    id: 'white',
    name: '白茶',
    en: 'WHITE TEA',
    leafMin: 4,
    leafMax: 5,
    waterMl: 200,
    tempMin: 90,
    tempMax: 95,
    vessel: '盖碗或玻璃杯',
    firstSteep: '45–60 秒',
    laterSteep: '每泡 +10–20 秒',
    rinse: '新白茶通常不洗；老白茶、紧压茶可快速润茶一次',
    steepCount: '5–7 泡',
    beginnerMistake: '水温太低、时间太短，茶汤寡淡；或长时间闷泡。',
    steps: [
      '温杯：热水温润盖碗或玻璃杯。',
      '投茶：200ml 水配 4–5g 干茶。',
      '注水：90–95℃，沿杯壁缓慢注水。',
      '出汤：新白茶首泡 45–60 秒；老白茶可快速润茶一次。',
      '续泡：每泡增加 10–20 秒，粗老白茶可转煮饮。'
    ]
  },
  {
    id: 'dark',
    name: '黑茶',
    en: 'DARK TEA',
    leafMin: 5,
    leafMax: 7,
    waterMl: 150,
    tempMin: 95,
    tempMax: 100,
    vessel: '盖碗或茶壶',
    firstSteep: '10–20 秒（润茶后）',
    laterSteep: '每泡 +5–10 秒',
    rinse: '建议润茶 1 次，紧压茶可快速润茶 1–2 次',
    steepCount: '8 泡以上',
    beginnerMistake: '把洗茶当成“洗掉农残”而反复久洗，反而损失风味。',
    steps: [
      '温杯：热水烫洗盖碗或茶壶。',
      '投茶：150ml 水配 5–7g 干茶，紧压茶先撬散。',
      '润茶：快速注水润茶 1 次，随即倒掉。',
      '出汤：再次注水，首泡 10–20 秒出汤。',
      '续泡：每泡增加 5–10 秒，后段可延长或煮饮。'
    ]
  }
]

export const brewDisclaimer = '以上参数为品类参考值，会因茶叶品种、嫩度、形态与个人口味而变化，不是所有同类茶叶通用的绝对标准。没有温度计时，静置时间只能粗略参考，室温和水量都会影响降温速度。英德红茶、英德绿茶的具体产品参数待茶庄确认。'
