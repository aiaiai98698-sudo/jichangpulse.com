<div align="center">

<img src="./public/og-default.png" alt="机场脉搏 Jichang Pulse — 选机场，先看稳定性" width="820" />

# 机场脉搏（Jichang Pulse）

**选机场，先看稳定性。**

独立原创的机场推荐、稳定性研究、真实付款周期审计、套餐比价与故障自查平台。

[![Astro 5](https://img.shields.io/badge/Astro-5.7-173BEB?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript Strict](https://img.shields.io/badge/TypeScript-Strict-10144D?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Canonical Pages](https://img.shields.io/badge/Canonical_Pages-93_(%2B404)-090E49?style=flat-square)](https://jichangpulse.com/sitemap/)
[![Keywords](https://img.shields.io/badge/Keywords-10%2C996_(8_Cats_%E2%89%A5500)-173BEB?style=flat-square)](https://jichangpulse.com/search/)
[![Audit Status](https://img.shields.io/badge/Preventive_Audit-0_P0_%2F_0_P1_%2F_0_P2-18a058?style=flat-square)](https://jichangpulse.com/methodology/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind_Local-315CFF?style=flat-square)](https://pagefind.app/)
[![Node 22](https://img.shields.io/badge/Cloudflare_Pages-Node_22_Zero--Config-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)

[规范站点 jichangpulse.com](https://jichangpulse.com/) · [万字稳定支柱](/stability/) · [月付资格研究](/research/monthly-eligibility/) · [机场价格总表](/prices/) · [站内搜索](/search/) · [RSS 订阅](/rss.xml)

</div>

---

## ✨ 核心特色

- **原创「蓝色信号波纹」出版级视觉**：`#090E49` 靛蓝深色、`#173BEB` 主蓝、`#315CFF` 强调蓝、`#D5FA23` 青柠信号点；桌面端 1280px 清晰网格，移动端 `360 / 390px` 全站零横向溢出，完整支持 `prefers-reduced-motion` 与无脚本阅读。
- **三组 24 个全展开首页专题 + 4 顶部独立功能入口**：推荐与评测（8）、价格与选购（8）、测速与技术（8）首屏全展开无需悬停；顶部常驻品牌查询、套餐试算、故障自查、站内搜索。
- **4 项纯浏览器本地交互工具**：零数据上传，绝不收集真实订阅链接、账号密码或节点密钥。
  1. **品牌查询（`/airports/#search`）**：79 家登记品牌中英文别名、账期、首付预算、流量、设备限制与证据状态组合筛选；
  2. **机场对比（`/compare/`）**：分币种、分类别横向对比，自动标识 `JC-030-P11` 等双值冲突冻结项；
  3. **续费与倍率试算器（`/tools/renewal/`）**：最小货币单位（分）精确计算首付、真实月付资格、向上取整回本月份与防重复乘倍率；
  4. **故障自查决策树（`/tools/diagnosis/`）**：7 大症状 × 10 节点 × 16 结论，严禁将单次超时直接断言为跑路。
- **交互式 8 大方向词库与本地全文搜索（`/search/`）**：融合 Pagefind 离线全文检索（**91 页 / 57,096 词**）与脱敏公开词库面板（**10,996 条去重词，8 大搜索方向各 ≥ 500 词**），支持 `?q=&cat=` URL 双向同步、`Esc` 全局清空与一键复制检索链接。
- **透明商业独立性**：仅对项目方授权的 **34 家推广组品牌（`JC-001` 至 `JC-034`）** 展示原文逐字一致的注册入口（`target="_blank" rel="nofollow sponsored noopener"` + 邻近佣金披露）；**45 家仅收录品牌严格 0 推广链接**；支持 `DISABLE_PROMO=true` 一键关闭，核心研究与工具输出逐字节不变。

---

## 📊 全站规模与质量基线（V4.6）

| 维度 | 实测基线 |
|---|---|
| **规范页面矩阵** | **93 个规范页面** + `404.html` + `robots.txt` + `sitemap.xml`（92 URL）+ `rss.xml`（39 条） |
| **多级内容构成** | 24 首页专题 · 15 核心工具/研究/信任页 · 28 官方客户端独立档案 · 16 篇长尾实战指南 · 7 份深度品牌档案 · 4 数据/术语汇总页 |
| **正文深度与原创度** | 去重有效汉字 **233,793 字**（0 未解析 `**`、0 重复 `<h2>`、**0 对跨页 5-gram ≥ 0.35**）；`/stability/` 万字支柱实测 **13,620 字** |
| **结构化数据与 FAQ** | `astro check`（125 文件）**0 错误 / 0 警告 / 0 提示**；**63 页 208 题 `FAQPage`** 与可见 DOM 逐字同步（0 错位、0 虚构评分） |
| **内链与可达性** | **4,282 条语义链接**（4,221 内链 / 61 外链），**0 孤页 / 0 死链 / 0 失效锚点**，最大点击深度 **2** |
| **品牌与套餐数据** | **79 家品牌**（34 推广 / 45 仅收录）· **560 唯一套餐 ID** · **716 报价分支**（14 条双值冲突冻结，含 `JC-030-P11`） |
| **原创月付资格研究** | `/research/monthly-eligibility/`：原始口径年付无同档月付 **`72/130 (55.38%)`**，其中 **`64/72 (88.89%)`** 品牌他档有月付（审核在售口径 `67/125 = 53.60%`） |
| **8 大方向关键词库** | **10,996 条规范化去重词**（核心行业 `692` / 商业选购 `650` / 品牌实体 `1,291` / 套餐数据 `3,448` / 价格比较 `1,750` / 技术知识 `832` / 自然问答 `1,479` / 动态增长 `854`） |
| **预防性 SEO/GEO/AEO 审计** | 已完成 V4.2 审计闭环复测：**0 P0 / 0 P1 / 0 P2**（494 个构建产物文件 **0 隐私/绝对路径泄漏**，176 HTML **0 英文内部状态码残留**） |

---

## 🗂 项目结构

```text
├── .node-version                  # 固定 Node 22（Cloudflare Pages 零配置构建）
├── astro.config.mjs               # Astro 5 静态构建配置（trailingSlash: 'always', _astro 资源目录）
├── package.json                   # engines.node >= 20 与完整脚本映射
├── public/                        # 静态资产（_headers, .htaccess, favicon.svg, og-default.png, apple-touch-icon.png, 脱敏搜索词库）
├── scripts/                       # Pagefind 索引构建（search-index.ts）与 IndexNow 预演脚本（indexnow-submit.ts）
└── src/
    ├── components/                # 头部、页脚、Logo、Hero 波纹、推广位、AnswerCard、自动目录组件
    ├── content/                   # 深度专题正文、16 篇长尾指南、6 份非模板化品牌档案 Markdown
    ├── data/                      # 28 份客户端独立技术档案、15 章万字支柱与脱敏公开 JSON 数据
    ├── layouts/                   # BaseLayout（Canonical, OG/Twitter, RSS, JSON-LD @graph, 站长验证钩子）
    ├── lib/                       # 站点清单、页面矩阵、导航定义、计费/故障树核心算法
    ├── pages/                     # 93 个规范静态页面路由 + 404 + robots.txt + sitemap.xml + rss.xml
    └── styles/                    # Blue Signal Wave 全局响应式样式系统
```

> 本地私有数据、审计报告、SQLite 词库引擎及交付压缩包均保留在本地未上传至公开仓库，确保公开仓纯净安全。

---

## 🚀 部署与公网索引（默认开启 `indexable: true`）

### 方式一：Cloudflare Pages（推荐，零配置）

在 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 选择本仓库，保持以下默认设置即可：

| 配置项 | 值 |
|---|---|
| Framework preset | `Astro`（或 `None`） |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 自动读取 `.node-version`（**`22`**） |

**生产索引与安全头默认就绪**：
- 默认开启全站收录（`process.env.INDEXABLE !== 'false'`），构建产物 `dist/robots.txt` 输出 `User-agent: *`、`Allow: /`、`Sitemap: https://jichangpulse.com/sitemap.xml`（`/search/` 不在 `robots.txt` 拦截，而是通过 `<meta name="robots" content="noindex, nofollow">` 干净退出索引并排除出 `sitemap.xml`）。
- `public/_headers` 已配置安全响应头（`X-Frame-Options: SAMEORIGIN`、`X-Content-Type-Options: nosniff`、`Referrer-Policy`、`Permissions-Policy`）与分层缓存策略，**绝不含 `X-Robots-Tag: noindex`**。

**可选环境变量（按需在部署后台配置）**：

| 变量名 | 默认值 | 说明 |
|---|---|---|
| `INDEXABLE` | `true` | 临时搭建测试/预发环境时设为 `false`，自动切换全站 `noindex` 与 `Disallow: /` |
| `DISABLE_PROMO` | `false` | 设为 `true` 可一键隐藏全部 34 家推广注册入口，客观研究与工具结果不变 |
| `SITE_VERIFY_GOOGLE` | 空 | 填入 Google Search Console 验证码，自动注入 `google-site-verification` meta |
| `SITE_VERIFY_BING` | 空 | 填入 Bing Webmaster 验证码，自动注入 `msvalidate.01` meta |
| `INDEXNOW_KEY` | 空 | 上线后配合 `scripts/indexnow-submit.ts --submit` 向 Bing/IndexNow 提交更新 |

### 方式二：Apache 2.4 静态托管

执行 `npm run build` 后上传 `dist/` 目录内容至网站根目录，目录内已自带 `public/.htaccess`（支持目录索引、HTTPS/规范域名规则、真实 404 与 MIME 映射）。

---

## 🛠 本地开发与常用命令

```bash
# 安装锁定依赖（Node >= 20，推荐 22）
npm ci

# 启动本地开发服务器
npm run dev

# 类型与 Astro 模板诊断（0 错误 / 0 警告 / 0 提示）
npm run check

# 正式生产构建（默认开启公网索引 + 构建 Pagefind 索引）
npm run build

# 私有预览构建（强制 noindex + 物理隔离 dist-preview/pagefind）
npm run build:preview

# IndexNow 提交预演（默认 --dry-run，不发送任何外部请求）
npm run indexnow:dry-run
```

---

## ⚖️ 数据诚实性、隐私与联系

- **事实与实测严格分离**：本库套餐、价格与线路声明源自核实资料基线（`2026-12-27`），所有未在自有授权测试环境中执行的测速与客户端实机安装均如实标注 **「暂未实测」**，绝不伪造实时在线率、测速曲线、用户评分或过期优惠码。
- **隐私边界**：全站交互工具 100% 在用户浏览器本地执行，不收集、不存储、不传输任何订阅地址、节点密钥或账户凭据。
- **商业披露**：推广注册链接均标注 `含推广链接，通过链接注册可能为本站带来佣金。`，与客观筛选、价格计算及原创研究完全隔离。
- **联系与纠错**：Telegram `@XXFF555333`（仅受理本站信息纠错与建议，非任何品牌官方客服）。
