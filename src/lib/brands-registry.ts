import type { PageManifestEntry } from './site';

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface BrandDossierMeta {
  brandId: string;
  slug: string;
  name: string;
  aliasLabel: string;
  pageId: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryQueries: string[];
  answerId: string;
  answerQuestion: string;
  answerConclusion: string;
  answerEvidence: string;
  focusTag: string;
  faqs: BrandFaq[];
  relatedPages: string[];
}

export const EXTRA_BRAND_DOSSIERS: BrandDossierMeta[] = [
  {
    brandId: 'JC-068',
    slug: 'cylink',
    name: '次元链接 Cylink',
    aliasLabel: 'Cylink',
    pageId: 'PG-BR-068',
    title: '次元链接（Cylink）事实档案：15 款套餐全周期额度、5 台设备限制与叠加包核查',
    description: '基于 V4.1.1 项目方核实数据库逐行核对次元链接 Cylink（JC-068）全部 15 款套餐（试用、入门、大众、狂热与叠加包），拆解整期一次发放额度与 5 台设备规则。',
    primaryKeyword: '次元链接 Cylink 套餐价格',
    secondaryQueries: ['Cylink 机场', '次元链接月付', '次元链接叠加包', 'JC-068'],
    answerId: 'ANS-JC068-01',
    answerQuestion: '次元链接 Cylink 套餐最核心的计费特征是什么？',
    answerConclusion: '次元链接最大特点是“额度按整个付款周期一次发放”，季付、半年付与年付总量并非月包简单乘倍数；同时限制 5 台设备，并把普通节点与专线节点分开计量。最低月付为入门档 19.8 元/月（103 GB），另有 9.8 元/10 天试用及 100 GB/550 GB 叠加包。',
    answerEvidence: '依据项目方核实通过版数据库 V4.1.1（基线 2026-12-27）JC-068 全部 15 条无冲突记录；本站尚未执行独立网络测速。',
    focusTag: '整期发放 + 叠加包结构',
    faqs: [
      {
        question: '次元链接的年付套餐是每月刷新还是整年共用？',
        answer: '按原始资料记载，次元链接（JC-068）额度按整个付款周期一次发放，例如入门年付 208.8 元对应 1262 GB 本期共用，而不是每月固定刷新 103 GB。',
      },
      {
        question: '次元链接的 16 元 / 80 元叠加包可以单独购买使用吗？',
        answer: '不可以。原资料明确标注两款叠加包（100 GB / 550 GB）属于追加额度，必须依附在主套餐之上，不能独立替代基础订阅。',
      },
      {
        question: '次元链接支持多少台设备同时使用？',
        answer: '资料记载设备限制为 5 台，普通与专线节点分开计量；至于具体公网 IP 并发上限与跨家庭共享边界，须下单前向商家核实最新条款。',
      },
    ],
    relatedPages: ['/brands/guangsuyun/', '/compare/high-data/', '/compare/devices/', '/prices/', '/airports/'],
  },
  {
    brandId: 'JC-040',
    slug: 'feiniaoyun',
    name: '飞鸟云',
    aliasLabel: '飞鸟云（不含同名 FlyingBird）',
    pageId: 'PG-BR-040',
    title: '飞鸟云（JC-040）事实档案：传家宝年付、月付 1 号刷新与 7 档不限时包核对',
    description: '逐条核查飞鸟云（JC-040）14 款无冲突套餐，明确与英文同名品牌 FlyingBird 区分；对比 12–48 元传家宝年付、10–20 元月付及 200GB–10TB 不限时总量包。',
    primaryKeyword: '飞鸟云套餐价格',
    secondaryQueries: ['飞鸟云不限时', '飞鸟云传家宝', '飞鸟云 FlyingBird 区别', 'JC-040'],
    answerId: 'ANS-JC040-01',
    answerQuestion: '看飞鸟云（JC-040）报价时，最容易混淆的两个问题是什么？',
    answerConclusion: '第一，必须将中文“飞鸟云（JC-040）”与英文同名近似品牌 FlyingBird 严格区分，切勿混看价格与口碑；第二，其年付传家宝（12/24/48 元）折合每月仅 1–4 元但不可单月购且刷新周期仍待核对，而常规月付（10/15/20 元）明确按每月 1 日刷新。',
    answerEvidence: '依据项目方核实数据库 V4.1.1（基线 2026-12-27）JC-040 全部 14 条记录；设备上限字段原文未标注（保留未知），本站尚未执行独立测速。',
    focusTag: '低门槛月付 + 7 档总量包',
    faqs: [
      {
        question: '飞鸟云（JC-040）和 FlyingBird 是同一家吗？',
        answer: '在本站审核目录中，JC-040 严格以中文“飞鸟云”独立建档，不自动并入名称近似的 FlyingBird；两者不可混用套餐价格或测速反馈。',
      },
      {
        question: '飞鸟云 12 元/年的传家宝套餐可以按 1 元/月买吗？',
        answer: '不能。JC-040-P01 标价为 12 元/年（仅计算折合 1.00 元/月），未见同 ID 月付分支；如需按月低成本试错，应查看 JC-040-P04（10 元/月，200 GB/月）。',
      },
      {
        question: '飞鸟云的设备数量限制是多少？',
        answer: '原资料未明确标注设备数量上限，本站严格保留“未知”，绝不将其写成“不限设备”；购买前建议查阅商家条款确认。',
      },
    ],
    relatedPages: ['/compare/traffic-packs/', '/compare/budget/', '/compare/monthly/', '/compare/reset-cycles/', '/airports/'],
  },
  {
    brandId: 'JC-045',
    slug: 'riolu',
    name: 'Riolu 精灵学院',
    aliasLabel: 'Riolu',
    pageId: 'PG-BR-045',
    title: 'Riolu 精灵学院（JC-045）事实档案：Iron–Super 七档周期与四档不限时包全核对',
    description: '核对 Riolu 精灵学院（JC-045）全部 13 款套餐（含 102 元超值年付、Iron 8 元/月到 Super 960 元/月、450GB–3600GB 不限时包）与快照协议 anytls/vmess/hysteria2。',
    primaryKeyword: 'Riolu 精灵学院套餐价格',
    secondaryQueries: ['Riolu 机场', '精灵学院月付', 'Riolu 不限时流量包', 'JC-045'],
    answerId: 'ANS-JC045-01',
    answerQuestion: 'Riolu 精灵学院（JC-045）的产品结构与选购注意点是什么？',
    answerConclusion: 'Riolu 覆盖极宽的流量跨度：从 8 元/月（30 GB Iron）一路延伸到 960 元/月（9600 GB Super），并列 4 档 450 GB–3600 GB 不限时总量包及 1 元/1 GB 试用。但需注意超值年付 50 GB（102 元/年）未见同档月付且刷新方式待确认，设备上限原文亦未标注（保持未知）。',
    answerEvidence: '依据项目方核实数据库 V4.1.1（基线 2026-12-27）JC-045 全部 13 条无冲突记录；协议信息仅反映检测快照记载，本站暂未执行独立测速。',
    focusTag: '宽跨度周期 + 协议快照',
    faqs: [
      {
        question: 'Riolu 精灵学院的 102 元超值年付划算还是 Iron 8 元月付划算？',
        answer: 'Iron 8 元/月对应 30 GB/月，年付 96 元；超值年付 102 元/年标注 50 GB，但刷新方式（按月还是整年）在原资料中尚待核实。未核清刷新口径前不宜直接按单价对比。',
      },
      {
        question: 'Riolu 记载的 anytls / vmess / hysteria2 协议需要什么客户端？',
        answer: '检测快照中提及的协议对客户端内核版本有要求（如较新的 Mihomo 或 sing-box 生态客户端）。请先核对 /knowledge/client-compatibility/ 中各软件的官方声明再决定迁移。',
      },
      {
        question: 'Riolu 的大流量 Super 档（9600 GB）支持按年付吗？',
        answer: '按本批资料结构，JC-045-P08 Super 仅列出 960 元/月与 2895 元/季两个报价分支，未见半年付或年付分支。',
      },
    ],
    relatedPages: ['/compare/high-data/', '/compare/traffic-packs/', '/knowledge/client-compatibility/', '/prices/', '/airports/'],
  },
  {
    brandId: 'JC-070',
    slug: 'fastlink',
    name: 'FastLink',
    aliasLabel: 'FastLink',
    pageId: 'PG-BR-070',
    title: 'FastLink（JC-070）事实档案：特价年付、四档阶梯订阅与 25GB–10TB 加油包拆解',
    description: '核查 FastLink（JC-070）全部 12 款无冲突套餐，对比 90 元特价年付、基础/加强/专业/至尊四档月季半年年付以及 7 档依附主套餐的加油包阶梯成本。',
    primaryKeyword: 'FastLink 套餐价格',
    secondaryQueries: ['FastLink 机场', 'FastLink 月付', 'FastLink 加油包', 'JC-070'],
    answerId: 'ANS-JC070-01',
    answerQuestion: 'FastLink（JC-070）各周期报价和加油包有什么规律？',
    answerConclusion: 'FastLink 常规四档（100/200/500/1000 GB/月）均完整提供月付、季付、半年付与年付，年付折算接近月付 8 折（如基础版 20 元/月 vs 190 元/年）；唯独特价年付 50 GB（90 元/年）未见同档月付分支。另有 25 GB 至 10 TB 七档加油包，均依附主套餐不可单独使用。',
    answerEvidence: '依据项目方核实数据库 V4.1.1（基线 2026-12-27）JC-070 全部 12 条无冲突记录；本站尚未执行独立网络测速。',
    focusTag: '四周期齐全 + 7 档加油包',
    faqs: [
      {
        question: 'FastLink 的特价年付（90 元/年）能按月 7.50 元买吗？',
        answer: '不能。JC-070-P01 仅见 90 元/年报价分支（7.50 元/月仅为平均折算），属于“品牌其他套餐有月付，但该特价档本身无月付”的典型样本。',
      },
      {
        question: 'FastLink 的 5 元 25GB 到 1500 元 10TB 加油包怎么买更合理？',
        answer: '加油包属于追加额度、依附主套餐。若仅偶发超额，可先看单次小额补包；若连续多月超额，通常直接升至上一档常规订阅（如加强版升专业版）比反复叠加小包更透明。',
      },
      {
        question: 'FastLink 是否有官方独立客户端或实测数据？',
        answer: '在本站当前基线中，FastLink 的设备数与客户端详情保持资料待补全状态，也尚未执行本站独立延迟与晚高峰实测。',
      },
    ],
    relatedPages: ['/research/monthly-eligibility/', '/compare/billing/', '/compare/high-data/', '/tools/renewal/', '/airports/'],
  },
  {
    brandId: 'JC-020',
    slug: 'civetnet',
    name: '灵猫网络',
    aliasLabel: 'civetnet',
    pageId: 'PG-BR-020',
    title: '灵猫网络（civetnet / JC-020）事实档案：同额度月/季/年付回本对照与不限时包分析',
    description: '核查灵猫网络（JC-020）10 款无冲突套餐，将 150 GB 与 300 GB 的月/季/年付放在同一标尺下测算回本点与差额，并独立隔离 65 元大流量定制档。',
    primaryKeyword: '灵猫网络套餐价格',
    secondaryQueries: ['灵猫网络 civetnet', '灵猫网络月付', '灵猫网络年付回本', 'JC-020'],
    answerId: 'ANS-JC020-01',
    answerQuestion: '为什么灵猫网络是做“同额度跨周期回本测算”的典型样本？',
    answerConclusion: '灵猫网络罕见地将完全相同的 150 GB/月与 300 GB/月额度分别拆成月付、季付、年付三组独立商品（均按订单日重置、标注 IPLC 与不限设备），因此可以直接精准计算年付回本月份：150 GB 档 195 元年付相对 25 元月付在第 8 个月回本；300 GB 档 295 元年付相对 45 元月付在第 7 个月回本。',
    answerEvidence: '依据项目方核实数据库 V4.1.1（基线 2026-12-27）JC-020 全部 10 条无冲突记录（JC-020-P10 定制档单独分栏）；本站暂未执行独立测速。',
    focusTag: '同额度三周期回本样本',
    faqs: [
      {
        question: '灵猫网络的年付 Small（195 元）和月付 Small（25 元）差多少？',
        answer: '两者均为 150 GB/月、按订单日重置。月付 12 个月总价 300 元，年付 195 元（折合 16.25 元/月），年付节省 105 元，但前期资金敞口增加 170 元，向上取整第 8 个月回本。',
      },
      {
        question: '灵猫网络的“不限时 Small/Big 重置九折”是什么意思？',
        answer: '原资料标注两款不限时包（100 元/100 GB、157 元/267 GB）为一次性总量用完即止，并提供“重置九折”说明；具体适用次数与是否限时活动须下单前向商家核实。',
      },
      {
        question: '灵猫网络 65 元/月大流量定制档为何未混入常规月付对比？',
        answer: 'JC-020-P10 属于定制展示档（500 GB/月），其完整限制与适用条款须单独确认，按本站规则与常规零售套餐分栏呈现。',
      },
    ],
    relatedPages: ['/articles/monthly-vs-annual-breakeven/', '/compare/billing/', '/compare/reset-cycles/', '/tools/renewal/', '/airports/'],
  },
  {
    brandId: 'JC-002',
    slug: 'twilight',
    name: '暮光加速',
    aliasLabel: 'twilight',
    pageId: 'PG-BR-002',
    title: '暮光加速（twilight / JC-002）事实档案：全 IPLC 声明、三款不限时包与 680 元独享节点隔离',
    description: '核查暮光加速（JC-002）9 款无冲突套餐，对比 109 元年付轻量版、20–180 元四档常规月付、219–959 元三款不限时总量包及 680 元独享私人定制节点。',
    primaryKeyword: '暮光加速套餐价格',
    secondaryQueries: ['暮光加速 twilight', '暮光加速不限时包', '暮光加速独享节点', 'JC-002'],
    answerId: 'ANS-JC002-01',
    answerQuestion: '暮光加速（JC-002）在对比时最需要注意哪两项价格边界？',
    answerConclusion: '第一，暮光加速常规月付（20–180 元）与三款不限时总量包（219/529/959 元）单位 GB 单价差异显著，适合完全不同的使用频率；第二，680 元/月的“独享私人定制节点”包含独立带宽及公网 IP，不能与常规共享节点按每 GB 成本直接横向比较。此外 109 元/年轻量版未见同档月付。',
    answerEvidence: '依据项目方核实数据库 V4.1.1（基线 2026-12-27）JC-002 全部 9 条无冲突记录；全 IPLC、2.5 Gbps 与晚高峰不限速均为商家页面声明，本站暂未执行独立测速。',
    focusTag: '全 IPLC 声明 + 独享节点分栏',
    faqs: [
      {
        question: '暮光加速的 109 元年付轻量版可以按 9.08 元月付吗？',
        answer: '不能。JC-002-P01 仅列出 109 元/年报价分支（9.08 元/月仅作折算参考）；如要按月试错，应看 JC-002-P02 基础版（20 元/月，120 GB/月）。',
      },
      {
        question: '暮光加速的三款不限时包（219/529/959 元）适合长期主力使用吗？',
        answer: '从单位流量价格看，轻量不限时包 219 元/150 GB ≈ 1.46 元/GB，显著高于基础月付（0.17 元/GB），更适合低频应急备用而非每月用满百 GB 的高频主力。',
      },
      {
        question: '暮光加速标称“全 IPLC、最高 2.5 Gbps”是否已经过本站实测？',
        answer: '尚未。上述带宽、协议未注明与不限设备数量均源自商家页面资料记载，本站未在自有授权环境下执行晚高峰吞吐实测。',
      },
    ],
    relatedPages: ['/brands/guangsuyun/', '/compare/dedicated/', '/compare/traffic-packs/', '/compare/backup/', '/airports/'],
  },
];

export function getBrandDossierManifestEntries(): PageManifestEntry[] {
  return EXTRA_BRAND_DOSSIERS.map((b) => ({
    pageId: b.pageId,
    siteId: 'jichangpulse',
    path: `/brands/${b.slug}/`,
    canonicalURL: `https://jichangpulse.com/brands/${b.slug}/`,
    parentId: 'PG-006',
    topicId: null,
    isHomeTopic: false,
    title: `${b.title} — 机场脉搏`,
    description: b.description,
    intentId: `INT-BRAND-${b.brandId}`,
    primaryKeyword: b.primaryKeyword,
    secondaryQueries: b.secondaryQueries,
    entityIds: [b.brandId, 'SITE-JICHANGPULSE'],
    contentType: 'brand',
    depthLevel: 'Brand',
    priority: 'P1',
    evidenceIds: ['EV-DB-V411'],
    requiredSections: ['事实档案概览', '全部套餐结构对照表', '选型与计费特征拆解', '待核实边界', '常见问题'],
    originalContribution: `基于 V4.1.1 无冲突真实记录对 ${b.name}（${b.brandId}）进行独立条款审计与计费特征拆解，不套用空模板，不包含未授权推广链接。`,
    relatedPages: b.relatedPages,
    answerIds: [b.answerId],
    reviewVersion: '2.3.0',
    publicAllowed: true,
    indexAllowed: true,
    searchAllowed: true,
    sitemapAllowed: true,
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
  }));
}
