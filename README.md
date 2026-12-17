# 清韵茶庄 · 品牌展示网站 1.0

面向广东英德红茶与绿茶的品牌与产品展示网站。定位是**品牌展示 + 茶知识工具**，不是电商商城——没有在线支付、订单、会员和后台。

当前版本为 1.0，源码位于本目录 `G:\Tea`；这是项目唯一工作目录，本地开发与 Trae 开发都在这里进行。

---

## 一、网站有什么

| 入口 | 路径 | 内容 |
|---|---|---|
| 首页 | `/` | 品牌首屏、门店产品与价格、茶与风物分类、三个实用入口、到店信息 |
| 茶叶 | `/tea` | 五类茶列表，英德红茶/绿茶优先；`/tea/:id` 为详情，可收藏与分享 |
| 选茶 | `/choose` | 自己喝（4 种口味）/ 送别人（5 个场景）/ 泡茶指南 |
| 泡茶 | `/brew` | 五类茶的克数、水温、时间与步骤，可预选茶类 |
| 我的 | `/me` | 本地茶篮、茶知识收藏、联系茶庄信息 |
| 收藏 | `/favorites` | 本地收藏列表与空状态 |
| 门店品类 | `/products` | 茶叶 / 土特产筛选、产品卡片与详情抽屉 |
| 茶庄介绍 | `/about` | 地域叙事与经营理念 |
| 联系我们 | `/contact` | 名称、电话、微信、地址、营业时间与地图占位 |

- **手机端**：底部固定四入口导航（首页 / 茶叶 / 选茶 / 我的）；**桌面端**：顶部四入口导航。
- **茶篮与收藏**只存本机浏览器（`localStorage`），不上传、不需登录。茶篮可导出纯文本清单，回到微信发给店主确认，不接入支付。
- 产品数据云端优先（CloudBase `qingyun_products`），不可用时回退本地 `src/data/products.ts`。

---

## 二、技术栈

| 项目 | 版本 |
|---|---|
| Vue | 3.5.46 |
| Vue Router | 5.5.3 |
| Vite | 8.4.0 |
| TypeScript | 6.0.3 |
| CloudBase JS SDK | 3.11.2 |

依赖版本已锁定，`package-lock.json` 已提交，安装可复现。字体使用系统字体栈，无外网字体依赖。

---

## 三、本地运行

环境要求：Node.js `^20.19.0` 或 `>=22.12.0`，npm 10+。

```bash
npm install
npm run dev        # 开发服务器 http://localhost:3000
npm run typecheck  # 类型检查
npm run build      # 类型检查 + 生产构建，输出 dist/
npm run preview    # 预览生产构建
```

> Windows 提示：若换盘或移动目录后出现 `vue-tsc 不是内部或外部命令`，是 `node_modules/.bin` 命令入口失效，重跑一次 `npm install` 即可。

---

## 四、目录结构

```text
G:\Tea/
├─ index.html / package.json / package-lock.json
├─ vite.config.ts / tsconfig*.json
├─ public/
│  └─ images/              本地 WebP 图片
├─ src/
│  ├─ main.ts              路由、页面标题、滚动行为
│  ├─ App.vue              站点头尾与桌面导航
│  ├─ styles.css           全站样式
│  ├─ views/               10 个页面组件
│  ├─ components/          收藏按钮、头图、手机底部栏
│  ├─ composables/         收藏、茶篮、产品数据、滚动锁
│  ├─ lib/cloudbase.ts     CloudBase 客户端与产品查询
│  ├─ utils/clipboard.ts   复制与降级
│  └─ data/                产品、门店信息、茶知识、送礼、冲泡数据
├─ dist/                   生产构建产物（部署用）
└─ XCX/                    独立微信小程序模板（跳微信小店，不并入网站）
```

---

## 五、改内容去哪里

| 要改什么 | 文件 |
|---|---|
| 门店名称 / 地址 / 电话 / 微信 / 营业时间 / 地图 | `src/data/site.ts` |
| 产品名称 / 价格 / 克重 / 风味 / 图片 | 优先改 CloudBase `qingyun_products` 表；无云端时改 `src/data/products.ts` |
| 五类茶与日常口味 | `src/data/teaKnowledge.ts` |
| 送礼场景与推荐理由 | `src/data/giftGuide.ts` |
| 冲泡参数与步骤 | `src/data/brewing.ts` |
| 图片 | `public/images/`，同名覆盖即可 |

页面统一通过 `src/composables/useProducts.ts` 读取产品数据，首页、产品页、茶篮共用同一份，不需要逐个页面改。

---

## 六、发布前必须补齐

以下均为占位内容，页面已用「待补充」明确标注，**正式对外前必须替换**：

- 门店地址、联系电话、拨号号码、微信号、营业时间、地图链接（`site.ts`）
- 真实产品资料：品牌、产地、等级、规格、售价（`products.ts` / 云端表）
- 正式 Logo（当前圆形印记为视觉占位）
- 真实商品图（当前图片为氛围示意，非对应茶品实拍）

茶知识与冲泡参数为通用参考，不涉及疾病治疗等功效宣称；具体品种、等级、产地与参数以茶庄实际资料为准。

---

## 七、线上地址

- 当前发布（WorkBuddy）：`https://qingyun-tea-74681.app.workbuddy.host/?sharecode=BDXNYYHVIC`
  - ⚠️ 必须带上 `?sharecode=BDXNYYHVIC`；去掉分享码访问会返回 403（2026-12-16 实测）
- 原 Trae 托管（备用）：`https://37mgjjotuhf7uml5svw.traesite.cn`（实测可直接打开，无需分享码）
- ~~CloudBase 应用托管：`https://qingyun-tea-<云环境ID>.webapps.tcloudbase.com`~~（2026-12-16 实测打开是别的项目「月读 YueRead」，链接无效，勿用。真实环境 ID 见本地 `.env.local`）

> 注意：静态托管使用 hash 路由（`/#/products`），刷新子页面和深链无需额外路由重写。若改用 history 路由，必须把未命中的路径回写到 `/index.html`。
