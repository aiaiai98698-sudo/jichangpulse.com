export type SymptomId =
  | 'all-timeout'
  | 'partial-failure'
  | 'subscription-failed'
  | 'panel-unreachable'
  | 'peak-slowdown'
  | 'quota-unusable'
  | 'quota-depleted-early';

export interface DiagnosisOption {
  optionId: string;
  label: string;
  conditions: string;
  nextQuestion: string | null;
  outcomeId?: string;
}

export interface DiagnosisQuestionNode {
  questionId: string;
  symptomId: SymptomId;
  prompt: string;
  helpText: string;
  availableOptions: DiagnosisOption[];
  possibleCauses: string[];
  excludedCauses: string[];
  evidenceNeeded: string[];
  recommendedAction: string;
  stopCondition: string;
  relatedArticle: string;
  version: string;
}

export interface DiagnosisOutcome {
  outcomeId: string;
  symptomId: SymptomId;
  statusLevel: '本地优先排查' | '配置与客户端问题' | '账户或额度待核' | '服务端待核验（不可单凭判定停运）' | '网络拥塞待对照';
  headline: string;
  possibleCauses: string[];
  excludedCauses: string[];
  evidenceNeeded: string[];
  unverifiedNotes: string[];
  recommendedAction: string[];
  stopCondition: string;
  relatedArticle: string;
  relatedArticleTitle: string;
  version: string;
}

export interface DiagnosisSymptomMeta {
  symptomId: SymptomId;
  title: string;
  shortDesc: string;
  firstQuestionId: string;
  relatedArticle: string;
}

export const DIAGNOSIS_VERSION = '1.0.0';

export const DIAGNOSIS_SYMPTOMS: DiagnosisSymptomMeta[] = [
  {
    symptomId: 'all-timeout',
    title: '全部节点超时',
    shortDesc: '延迟测试全部超时（Timeout / -1），无法通过任何节点访问外部网站',
    firstQuestionId: 'Q-AT-1',
    relatedArticle: '/troubleshoot/all-timeout/',
  },
  {
    symptomId: 'partial-failure',
    title: '部分节点异常',
    shortDesc: '香港/日本/新加坡等部分地区超时或极慢，但仍有其他节点可正常连通',
    firstQuestionId: 'Q-PF-1',
    relatedArticle: '/knowledge/status-check/',
  },
  {
    symptomId: 'subscription-failed',
    title: '订阅更新失败',
    shortDesc: '客户端点击更新订阅时提示 403、超时、解析失败或节点列表为空',
    firstQuestionId: 'Q-SUB-1',
    relatedArticle: '/troubleshoot/subscription/',
  },
  {
    symptomId: 'panel-unreachable',
    title: '官网或面板无法访问',
    shortDesc: '浏览器打不开机场官网或用户后台，不确定是否停运或仅域名变更',
    firstQuestionId: 'Q-PN-1',
    relatedArticle: '/knowledge/status-check/',
  },
  {
    symptomId: 'peak-slowdown',
    title: '晚高峰卡顿',
    shortDesc: '白天使用正常，但每晚 20:00–23:30 视频缓冲、网页加载慢或频繁断流',
    firstQuestionId: 'Q-PK-1',
    relatedArticle: '/troubleshoot/peak-hours/',
  },
  {
    symptomId: 'quota-unusable',
    title: '套餐有额度但无法使用',
    shortDesc: '用户后台显示套餐未过期且仍有剩余流量，但连接节点无响应或持续报错',
    firstQuestionId: 'Q-QU-1',
    relatedArticle: '/troubleshoot/quota/',
  },
  {
    symptomId: 'quota-depleted-early',
    title: '流量提前耗尽',
    shortDesc: '感觉平时没用多少流量，但后台剩余额度突然归零或下降极快',
    firstQuestionId: 'Q-QD-1',
    relatedArticle: '/troubleshoot/quota/',
  },
];

export const DIAGNOSIS_QUESTIONS: Record<string, DiagnosisQuestionNode> = {
  'Q-AT-1': {
    questionId: 'Q-AT-1',
    symptomId: 'all-timeout',
    prompt: '关闭代理客户端（并关闭系统代理与 TUN 模式）后，本机直连国内常规网站是否正常？',
    helpText: '先验证本地底层宽带、Wi-Fi、运营商移动网络及系统 DNS 是否工作。',
    availableOptions: [
      {
        optionId: 'at-1-no',
        label: '关闭代理后，国内常规网站也无法打开或极慢',
        conditions: 'local_direct_network_failed == true',
        nextQuestion: null,
        outcomeId: 'OUT-AT-LOCAL-NET',
      },
      {
        optionId: 'at-1-yes',
        label: '关闭代理后，国内常规网站完全正常',
        conditions: 'local_direct_network_failed == false',
        nextQuestion: 'Q-AT-2',
      },
    ],
    possibleCauses: ['本地宽带/Wi-Fi 断网', '残留系统代理端口未清除', '系统 DNS 劫持或无响应'],
    excludedCauses: [],
    evidenceNeeded: ['关闭代理后的直连连通性测试结果'],
    recommendedAction: '先彻底退出代理软件，检查系统代理是否已还原为直连。',
    stopCondition: '若关闭代理后直连依然失败，停止排查机场服务，优先修复本地网络。',
    relatedArticle: '/troubleshoot/all-timeout/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-AT-2': {
    questionId: 'Q-AT-2',
    symptomId: 'all-timeout',
    prompt: '切换另一套网络（例如从宽带 Wi-Fi 切换至手机 4G/5G 热点）并核对系统时间误差（需在 60 秒以内）后，节点是否恢复？',
    helpText: 'VMess/VLESS/Trojan/TLS 握手对本机时间敏感；同时换网可区分本地宽带阻断与服务端异常。',
    availableOptions: [
      {
        optionId: 'at-2-recovered',
        label: '换网络或校准系统时间后，节点立刻恢复连通',
        conditions: 'switched_network_or_time_sync == recovered',
        nextQuestion: null,
        outcomeId: 'OUT-AT-ENV-BLOCK',
      },
      {
        optionId: 'at-2-still-timeout',
        label: '换不同运营商网络且时间准确，仍然全部超时',
        conditions: 'switched_network_or_time_sync == still_timeout',
        nextQuestion: 'Q-AT-3',
      },
    ],
    possibleCauses: ['当前宽带/公司网/校园网端口或 DNS 限制', '本机系统时间偏差超过 90 秒', '代理软件与其他 VPN/杀毒软件冲突'],
    excludedCauses: ['本地基础联网完全断开'],
    evidenceNeeded: ['跨运营商网络对照结果', '系统时间同步状态'],
    recommendedAction: '开启系统自动同步时间，并关闭其他同时运行的加速器或 VPN。',
    stopCondition: '若换网即恢复，问题局限在原接入网络，勿误判机场停运。',
    relatedArticle: '/troubleshoot/all-timeout/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-AT-3': {
    questionId: 'Q-AT-3',
    symptomId: 'all-timeout',
    prompt: '登录用户面板核对：套餐是否在有效期内、剩余流量大于 0，且能否成功拉取最新订阅？',
    helpText: '请勿向任何第三方网站或陌生人透露你的订阅地址、密码或节点密钥。',
    availableOptions: [
      {
        optionId: 'at-3-expired',
        label: '套餐已过期、流量归零，或订阅已重置需重新导入',
        conditions: 'account_quota_or_sub_expired == true',
        nextQuestion: null,
        outcomeId: 'OUT-AT-ACCOUNT',
      },
      {
        optionId: 'at-3-active-sub-ok',
        label: '套餐有效、流量充足、订阅可更新，但跨网所有节点仍超时',
        conditions: 'account_active == true && all_nodes_timeout_multi_net == true',
        nextQuestion: null,
        outcomeId: 'OUT-AT-SERVICE-VERIFY',
      },
      {
        optionId: 'at-3-sub-fail',
        label: '订阅也无法更新或面板打不开',
        conditions: 'subscription_or_panel_unreachable == true',
        nextQuestion: 'Q-PN-1',
      },
    ],
    possibleCauses: ['套餐到期或流量耗尽', '节点域名/端口已更新但本地仍是旧订阅', '服务商入口线路大面积波动或维护'],
    excludedCauses: ['本机完全断网', '单一 Wi-Fi 网络阻断', '系统时间偏差'],
    evidenceNeeded: ['面板套餐有效期与剩余流量截图（自留）', '最新订阅更新时间', '服务商公告渠道记录'],
    recommendedAction: '重新拉取订阅并用浏览器实际访问多个目标站，不要只看客户端测速数字。',
    stopCondition: '即使全部节点当前超时，也只能归类为“服务端异常待核验”，不得直接断言跑路。',
    relatedArticle: '/troubleshoot/all-timeout/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-PF-1': {
    questionId: 'Q-PF-1',
    symptomId: 'partial-failure',
    prompt: '异常节点是否集中在单一地区/单一协议，而切换同套餐其他地区节点可正常打开网页？',
    helpText: '部分节点不可用常与单线路维护、特定入口被清洗或测速 URL 被拦截有关。',
    availableOptions: [
      {
        optionId: 'pf-1-single-region',
        label: '仅单一地区或少数节点不可用，其他地区节点正常',
        conditions: 'partial_region_only == true',
        nextQuestion: null,
        outcomeId: 'OUT-PF-ROUTE-MAINT',
      },
      {
        optionId: 'pf-1-client-test-only',
        label: '仅测速显示超时，但选中节点后实际可以打开网页',
        conditions: 'urltest_failed_but_traffic_works == true',
        nextQuestion: null,
        outcomeId: 'OUT-PF-TEST-TARGET',
      },
    ],
    possibleCauses: ['单地区落地机或中转入口临时维护', '客户端 URLTest 测试目标地址不可达', '客户端旧内核不支持新节点协议'],
    excludedCauses: ['全站停运', '账号整体封禁'],
    evidenceNeeded: ['可用节点与异常节点的地区/协议清单', '实际网页访问与测速结果的对照'],
    recommendedAction: '优先切换同套餐其他可用地区节点，更新订阅查看该节点是否已下线或更换入口。',
    stopCondition: '存在其他可用节点时，可排除整体停运假设，持续观察异常地区恢复记录即可。',
    relatedArticle: '/knowledge/status-check/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-SUB-1': {
    questionId: 'Q-SUB-1',
    symptomId: 'subscription-failed',
    prompt: '更新订阅时，客户端当前是“开启系统代理/TUN”状态还是“完全直连”状态？并请留意报错关键词。',
    helpText: '在旧节点已失效时仍走代理拉取订阅，极易触发自身循环超时。',
    availableOptions: [
      {
        optionId: 'sub-1-proxy-loop',
        label: '开启着代理在更新，或提示 TLS/连接超时',
        conditions: 'updating_over_broken_proxy == true',
        nextQuestion: 'Q-SUB-2',
      },
      {
        optionId: 'sub-1-403-or-parse',
        label: '直连下返回 403 / 404 / 无法解析 YAML 或 JSON 格式',
        conditions: 'http_403_404_or_parse_error == true',
        nextQuestion: null,
        outcomeId: 'OUT-SUB-FORMAT-OR-AUTH',
      },
    ],
    possibleCauses: ['走失效代理拉取订阅形成死循环', '客户端 User-Agent 与订阅格式不匹配', '订阅链接已过期或被重置', '订阅域名被本地 DNS 污染'],
    excludedCauses: [],
    evidenceNeeded: ['客户端完整报错码（如 403、404、EOF、YAML parse error）', '客户端名称与版本号'],
    recommendedAction: '先关闭代理直连重试，核对订阅格式（Clash/Mihomo 与 sing-box 不可混用）。',
    stopCondition: '请勿将个人订阅链接粘贴到陌生在线转换工具中，避免凭据泄露。',
    relatedArticle: '/troubleshoot/subscription/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-SUB-2': {
    questionId: 'Q-SUB-2',
    symptomId: 'subscription-failed',
    prompt: '关闭代理直连（或换手机热点）并核对客户端是否为官方较新版本后，订阅更新是否恢复？',
    helpText: '旧版 Clash for Windows 等已停止维护客户端可能不支持 Hysteria2、VLESS Reality 或新版 Mihomo 字段。',
    availableOptions: [
      {
        optionId: 'sub-2-ok',
        label: '关闭代理直连或升级官方客户端后恢复更新',
        conditions: 'direct_or_upgraded_client_works == true',
        nextQuestion: null,
        outcomeId: 'OUT-SUB-CLIENT-RECOVERED',
      },
      {
        optionId: 'sub-2-still-fail',
        label: '跨网直连且客户端版本较新，依然无法拉取或返回 5xx',
        conditions: 'multi_net_direct_sub_fail == true',
        nextQuestion: null,
        outcomeId: 'OUT-SUB-SERVER-CHECK',
      },
    ],
    possibleCauses: ['已停更客户端内核不兼容新协议字段', '订阅下发服务器临时故障或更换域名'],
    excludedCauses: ['代理套娃导致的拉取超时'],
    evidenceNeeded: ['跨网络直连状态码', '后台最新订阅地址是否变更'],
    recommendedAction: '对照本站客户端兼容性矩阵确认内核版本，并在官方后台核对订阅域名是否已更新。',
    stopCondition: '订阅更新失败不等于节点已停运；若旧配置节点仍可连通，先不要删除现有配置。',
    relatedArticle: '/troubleshoot/subscription/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-PN-1': {
    questionId: 'Q-PN-1',
    symptomId: 'panel-unreachable',
    prompt: '官网/面板无法访问时，你现有的节点连通性与官方公告频道（如 Telegram 频道）情况如何？',
    helpText: '运营状态必须拆成官网、面板、订阅、节点与公告五层独立核验。',
    availableOptions: [
      {
        optionId: 'pn-1-nodes-ok',
        label: '仅官网打不开，但现有节点仍可正常连接',
        conditions: 'panel_down_nodes_up == true',
        nextQuestion: null,
        outcomeId: 'OUT-PN-DOMAIN-BLOCK',
      },
      {
        optionId: 'pn-1-all-down',
        label: '官网、面板、订阅与节点均异常，且暂无恢复公告',
        conditions: 'multi_layer_unreachable == true',
        nextQuestion: null,
        outcomeId: 'OUT-PN-HIGH-RISK-WATCH',
      },
    ],
    possibleCauses: ['官网主域名在本地网络被屏蔽或更换备用域名', '前端面板维护或证书过期', '服务商出现全局故障或运营风险'],
    excludedCauses: [],
    evidenceNeeded: ['节点实际连通性', '跨网络面板访问结果', '官方公告/工单响应记录与持续时长'],
    recommendedAction: '逐层记录官网、面板、订阅、节点四项状态与观测时间，避免单点盲猜。',
    stopCondition: '单次官网打不开绝不能判定跑路；即使多层异常，在持续核验前也标注“异常/待核验”并暂缓续费。',
    relatedArticle: '/knowledge/status-check/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-PK-1': {
    questionId: 'Q-PK-1',
    symptomId: 'peak-slowdown',
    prompt: '在同样设备、同样客户端与同样测试目标下，白天非高峰（如 10:00–16:00）与晚高峰（20:00–23:00）是否有明显落差？',
    helpText: '先用本地宽带直连测速排除家庭 Wi-Fi 干扰、路由过热或家人占满带宽。',
    availableOptions: [
      {
        optionId: 'pk-1-same-day-night',
        label: '白天也同样卡顿，或本地直连本身就掉速/高丢包',
        conditions: 'slow_all_day_or_local_loss == true',
        nextQuestion: null,
        outcomeId: 'OUT-PK-LOCAL-OR-DEVICE',
      },
      {
        optionId: 'pk-1-night-only',
        label: '本地直连稳定、白天流畅，仅晚高峰出现明显降速或丢包',
        conditions: 'night_peak_degradation_confirmed == true',
        nextQuestion: null,
        outcomeId: 'OUT-PK-CONGESTION',
      },
    ],
    possibleCauses: ['晚高峰跨境出口或中转带宽拥塞', '本地宽带晚间 QoS 或 Wi-Fi 信道干扰', '单一热门地区节点负载过高'],
    excludedCauses: [],
    evidenceNeeded: ['白天与晚高峰同条件对照记录（至少 3 次以上样本）', '本地直连基线延迟与丢包'],
    recommendedAction: '分别记录白天和晚高峰多个地区节点的中位数吞吐与失败率，切勿用单次测速下结论。',
    stopCondition: '若连续多晚不同地区均显著恶化，可先控制单次续费周期或评估备用方案。',
    relatedArticle: '/troubleshoot/peak-hours/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-QU-1': {
    questionId: 'Q-QU-1',
    symptomId: 'quota-unusable',
    prompt: '请核对账户面板中的三项信息：到期时间、流量重置周期、同时在线设备/IP 限制，是否存在异常触发？',
    helpText: '有余额但用不了，常见于总有效期已到、套餐刚续费未同步订阅或触发设备并发限制。',
    availableOptions: [
      {
        optionId: 'qu-1-expired-or-limit',
        label: '存在到期/并发限制/刚续费未刷新订阅等情况',
        conditions: 'expiry_or_concurrency_or_stale_sub == true',
        nextQuestion: null,
        outcomeId: 'OUT-QU-ACCOUNT-SYNC',
      },
      {
        optionId: 'qu-1-clean',
        label: '有效期、额度、设备数均正常且已刷新订阅，但仍无法使用',
        conditions: 'account_clean_still_unusable == true',
        nextQuestion: 'Q-AT-1',
      },
    ],
    possibleCauses: ['剩余流量未归零但套餐有效期已结束', '续费或重置后未重新更新本地订阅', '超出商家并发 IP 或客户端限制'],
    excludedCauses: [],
    evidenceNeeded: ['面板到期时间', '当前连接设备数', '最后一次成功更新订阅时间'],
    recommendedAction: '先核对有效期并重新拉取订阅；若规则不明确，向商家工单核实而非猜测。',
    stopCondition: '账户核对无误后转入“全部节点超时”本地网络排查分支。',
    relatedArticle: '/troubleshoot/quota/',
    version: DIAGNOSIS_VERSION,
  },
  'Q-QD-1': {
    questionId: 'Q-QD-1',
    symptomId: 'quota-depleted-early',
    prompt: '是否使用过高倍率节点（如 2x / 3x / 5x）、开启了全局代理（含国内视频/云盘同步/系统更新），或共享了订阅？',
    helpText: '高倍率节点会把实际传输量乘以倍率扣减；全局代理会让网盘、iCloud、Steam 等大流量全部走代理。',
    availableOptions: [
      {
        optionId: 'qd-1-multiplier-or-global',
        label: '用过高倍率节点、开过全局模式，或后台有大文件同步',
        conditions: 'multiplier_or_global_or_sync == true',
        nextQuestion: null,
        outcomeId: 'OUT-QD-USAGE-AUDIT',
      },
      {
        optionId: 'qd-1-unexpected',
        label: '全为 1x 节点且确认无大流量行为，流量仍异常激增',
        conditions: 'unexpected_quota_drain == true',
        nextQuestion: null,
        outcomeId: 'OUT-QD-SUB-LEAK',
      },
    ],
    possibleCauses: ['高倍率节点放大计费量', '全局代理模式吞掉本地同步与视频流量', '订阅链接泄露被他人使用', '误把一次性总量包当成每月刷新套餐'],
    excludedCauses: [],
    evidenceNeeded: ['面板流量明细时间戳', '所选节点倍率标注', '当前客户端代理模式（规则/全局）'],
    recommendedAction: '核对面板流量明细，使用续费试算工具核算倍率消耗，疑似泄露时立即重置订阅链接。',
    stopCondition: '在未核实提前续费是否立即重置流量前，请勿盲目重复下单。',
    relatedArticle: '/troubleshoot/quota/',
    version: DIAGNOSIS_VERSION,
  },
};

export const DIAGNOSIS_OUTCOMES: Record<string, DiagnosisOutcome> = {
  'OUT-AT-LOCAL-NET': {
    outcomeId: 'OUT-AT-LOCAL-NET',
    symptomId: 'all-timeout',
    statusLevel: '本地优先排查',
    headline: '高概率为本地网络或残留系统代理异常，尚无证据指向机场服务故障',
    possibleCauses: ['本地宽带、路由器或 Wi-Fi 断网', '代理软件异常退出导致系统代理端口残留', '本地 DNS 配置失效'],
    excludedCauses: ['目前尚不能归咎于机场节点或运营异常'],
    evidenceNeeded: ['关闭代理并清空系统代理后的直连状态', '路由器重拨或手机热点测试结果'],
    unverifiedNotes: ['尚未验证更换网络后节点是否可用'],
    recommendedAction: [
      '彻底退出代理客户端，检查系统网络设置中的 HTTP/SOCKS 代理是否全部关闭。',
      '尝试切换手机热点或重启路由器，确认本机基础联网恢复正常后再测试节点。',
    ],
    stopCondition: '在本地直连恢复前，不要重装订阅、不要判定机场故障，更不要因故障临时购买新套餐。',
    relatedArticle: '/troubleshoot/all-timeout/',
    relatedArticleTitle: '节点全超时完整排查指南',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-AT-ENV-BLOCK': {
    outcomeId: 'OUT-AT-ENV-BLOCK',
    symptomId: 'all-timeout',
    statusLevel: '本地优先排查',
    headline: '问题定位在原接入网络环境或系统时间偏差，机场节点本身处于可用状态',
    possibleCauses: ['原宽带/校园网/公司防火墙拦截特定端口或 DNS', '本机时间与标准时间误差过大导致 TLS/VMess 认证失败', '本地安全软件或另一款 VPN 拦截流量'],
    excludedCauses: ['全站停运', '套餐过期或流量耗尽'],
    evidenceNeeded: ['原网络与备用网络的差异项（DNS、协议端口、防火墙规则）'],
    unverifiedNotes: ['原宽带是否对特定中转 IP 做临时限流尚需持续观察'],
    recommendedAction: [
      '保持系统时间自动校准，核查是否开启了冲突的系统 VPN 或网游加速器。',
      '在原网络下尝试更换 DNS（如 DoH）或切换不同协议/端口的节点。',
    ],
    stopCondition: '既然换网已恢复，请勿将此次波动记为机场停运事件。',
    relatedArticle: '/troubleshoot/all-timeout/',
    relatedArticleTitle: '节点全超时完整排查指南',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-AT-ACCOUNT': {
    outcomeId: 'OUT-AT-ACCOUNT',
    symptomId: 'all-timeout',
    statusLevel: '账户或额度待核',
    headline: '异常源于账户有效期、流量额度或旧订阅未同步，而非服务商停运',
    possibleCauses: ['套餐已到期', '当期流量已用尽尚未到重置日', '后台重置了订阅密钥但客户端仍使用旧配置'],
    excludedCauses: ['本地基础联网故障'],
    evidenceNeeded: ['用户后台显示的真实到期时间、剩余流量与重置日期'],
    unverifiedNotes: ['提前续费是否立即重置当期流量需以该商家条款为准，不能默认假设'],
    recommendedAction: [
      '先在官方后台确认到期时间与刷新周期（区分购买日起每 30 天与自然月 1 日）。',
      '若已重置过订阅链接，删除旧配置后重新导入最新订阅（切勿泄露链接给第三方）。',
    ],
    stopCondition: '核对账期与重置条款后再决定是否续费或加购，避免重复扣费。',
    relatedArticle: '/troubleshoot/quota/',
    relatedArticleTitle: '流量用完了与重置规则核对',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-AT-SERVICE-VERIFY': {
    outcomeId: 'OUT-AT-SERVICE-VERIFY',
    symptomId: 'all-timeout',
    statusLevel: '服务端待核验（不可单凭判定停运）',
    headline: '已排除基础本地网络因素，进入“服务端异常待核验”状态（不等于跑路结论）',
    possibleCauses: ['服务商中转入口大面积维护或线路波动', '客户端内核版本过旧导致全节点握手失败', '测速目标 URL 被拦截但部分真实流量可能仍通'],
    excludedCauses: ['本机断网', '单一网络阻断', '账户过期'],
    evidenceNeeded: ['另一款不同内核客户端（如 Mihomo 与 sing-box 交叉）验证结果', '官方公告渠道通知', '持续观察时间窗口记录'],
    unverifiedNotes: ['单次跨网超时仍可能是临时维护或客户端内核兼容问题，不能直接断言品牌跑路'],
    recommendedAction: [
      '先用浏览器实际访问普通外部页面，排除仅 URLTest 测速地址失效的情况。',
      '按“运营状态核验”四层清单核对官网、面板、订阅与公告，记录异常开始时间，在恢复前暂缓大额长期续费。',
    ],
    stopCondition: '未取得持续多日失联与多层不可达证据前，保持“待核验”结论，不传谣不恐慌。',
    relatedArticle: '/knowledge/status-check/',
    relatedArticleTitle: '运营状态四层证据核验框架',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-PF-ROUTE-MAINT': {
    outcomeId: 'OUT-PF-ROUTE-MAINT',
    symptomId: 'partial-failure',
    statusLevel: '服务端待核验（不可单凭判定停运）',
    headline: '单地区或局部线路波动，服务整体仍在运行',
    possibleCauses: ['特定中转入口或落地服务器临时维护', '单个运营商到特定入口路由绕路或丢包'],
    excludedCauses: ['全站停运', '账户被封禁'],
    evidenceNeeded: ['异常地区列表、发生时间及官方维护公告'],
    unverifiedNotes: ['该异常地区的预计恢复时间未知，需以官方公告为准'],
    recommendedAction: [
      '先更新一次订阅，查看异常节点是否已替换为新入口或标记维护。',
      '临时切换至同套餐其他可用地区节点，记录本次局部故障持续时间供后续续费参考。',
    ],
    stopCondition: '其他节点正常时，继续正常使用并观察即可。',
    relatedArticle: '/knowledge/status-check/',
    relatedArticleTitle: '运营状态四层证据核验框架',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-PF-TEST-TARGET': {
    outcomeId: 'OUT-PF-TEST-TARGET',
    symptomId: 'partial-failure',
    statusLevel: '配置与客户端问题',
    headline: '测速目标 URL 异常造成的“假超时”，节点实际可转发流量',
    possibleCauses: ['客户端默认延迟测试链接被落地机屏蔽或返回非预期状态码', '节点支持 TCP 但拦截了特定测速探针'],
    excludedCauses: ['节点完全宕机', '账户欠费'],
    evidenceNeeded: ['客户端设置中的延迟测试 URL 配置项'],
    unverifiedNotes: ['实际下载吞吐与晚高峰稳定性仍需通过真实任务观察'],
    recommendedAction: [
      '在客户端设置中检查延迟测试 URL，替换为常规 204 响应测试地址后复测。',
      '以实际打开目标网站与传输体验为准，不把测速列表超时直接当成不可用。',
    ],
    stopCondition: '实际访问正常时，无需反复切换或重购套餐。',
    relatedArticle: '/knowledge/speed-test/',
    relatedArticleTitle: '测速怎么看：延迟、吞吐与误判解析',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-SUB-FORMAT-OR-AUTH': {
    outcomeId: 'OUT-SUB-FORMAT-OR-AUTH',
    symptomId: 'subscription-failed',
    statusLevel: '配置与客户端问题',
    headline: '订阅授权、User-Agent 或配置格式不匹配（常见于 403 / 解析失败）',
    possibleCauses: ['将 Clash YAML 订阅导入了 sing-box/v2ray 客户端（或反向）', '客户端自定义 User-Agent 触发订阅风控返回 403', '旧订阅令牌已被重置或账户到期'],
    excludedCauses: ['不能仅凭订阅 403 推断机场运营异常'],
    evidenceNeeded: ['完整 HTTP 状态码', '当前客户端名称与内核类型', '商家后台支持的订阅格式清单'],
    unverifiedNotes: ['不同客户端版本对新协议字段支持不一，需按客户端矩阵核对'],
    recommendedAction: [
      '先核对客户端内核（Mihomo / sing-box / Xray）与导入的订阅类型是否一致。',
      '到官方后台重新复制对应格式的订阅，切勿把私密订阅地址提交到不明第三方转换站。',
    ],
    stopCondition: '核对格式并验证直连后若仍报 403/5xx，再记录证据联系商家官方工单。',
    relatedArticle: '/troubleshoot/subscription/',
    relatedArticleTitle: '订阅更新失败全场景排查',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-SUB-CLIENT-RECOVERED': {
    outcomeId: 'OUT-SUB-CLIENT-RECOVERED',
    symptomId: 'subscription-failed',
    statusLevel: '配置与客户端问题',
    headline: '已排除服务端异常，原因为代理套娃或旧版客户端兼容问题',
    possibleCauses: ['通过已失效的旧节点拉取新订阅导致超时', '停更客户端不支持新协议语法'],
    excludedCauses: ['服务端订阅下发宕机'],
    evidenceNeeded: ['当前恢复使用的客户端版本号'],
    unverifiedNotes: ['后续若协议升级，仍需关注客户端官方发布说明'],
    recommendedAction: [
      '以后更新订阅前优先关闭代理或确认当前所选节点连通。',
      '保持使用仍在活跃维护的官方版本客户端。',
    ],
    stopCondition: '订阅更新恢复且节点连通后即可结束本次排查。',
    relatedArticle: '/knowledge/client-compatibility/',
    relatedArticleTitle: '代理客户端官方入口与兼容性矩阵',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-SUB-SERVER-CHECK': {
    outcomeId: 'OUT-SUB-SERVER-CHECK',
    symptomId: 'subscription-failed',
    statusLevel: '服务端待核验（不可单凭判定停运）',
    headline: '跨网直连仍无法拉取订阅：订阅下发端待核验（切勿立刻删旧配置）',
    possibleCauses: ['订阅域名更换或证书过期', '订阅下发接口临时 5xx 异常', '特定地区 DNS 干扰订阅域名'],
    excludedCauses: ['本地代理套娃'],
    evidenceNeeded: ['后台是否发布了新订阅域名', '旧本地配置文件中的节点是否仍可连通'],
    unverifiedNotes: ['订阅接口故障不必然代表节点全部失效，也不构成跑路证据'],
    recommendedAction: [
      '保留客户端中现有的旧节点配置，先测试旧节点能否继续使用。',
      '检查商家官网或公告频道是否更换了订阅域名前缀。',
    ],
    stopCondition: '在未确认节点与公告全层失效前，标记为“订阅端异常待核验”。',
    relatedArticle: '/troubleshoot/subscription/',
    relatedArticleTitle: '订阅更新失败全场景排查',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-PN-DOMAIN-BLOCK': {
    outcomeId: 'OUT-PN-DOMAIN-BLOCK',
    symptomId: 'panel-unreachable',
    statusLevel: '本地优先排查',
    headline: '大概率为官网域名本地访问受限或更换备用入口，节点服务仍在运行',
    possibleCauses: ['原官网域名在当前运营商网络下不可直连', '商家启用了新的导航发布页或备用域名'],
    excludedCauses: ['全站停运或跑路'],
    evidenceNeeded: ['官网备用域名公告', '开启现有节点后能否打开面板'],
    unverifiedNotes: ['需警惕假冒同名钓鱼域名，仅通过此前保存的官方发布页核对'],
    recommendedAction: [
      '通过你此前留存的官方渠道核实最新可用域名，切勿轻信搜索结果中的陌生广告链接。',
      '现有节点正常时可继续观察，记录下次续费前的状态表现。',
    ],
    stopCondition: '节点正常运行即可直接推翻“已跑路”猜测。',
    relatedArticle: '/knowledge/status-check/',
    relatedArticleTitle: '运营状态四层证据核验框架',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-PN-HIGH-RISK-WATCH': {
    outcomeId: 'OUT-PN-HIGH-RISK-WATCH',
    symptomId: 'panel-unreachable',
    statusLevel: '服务端待核验（不可单凭判定停运）',
    headline: '多层访问同时异常：进入高优先级风险观察期，建议暂缓续费',
    possibleCauses: ['上游机房或面板托管商突发中断', '域名/证书同时失效且公告延迟', '存在潜在停运或长期失联风险'],
    excludedCauses: ['单一官网域名访问受限'],
    evidenceNeeded: ['连续 24–72 小时跨网络复测记录', '官方频道/工单是否有实质回复', '多地区节点连通性日志'],
    unverifiedNotes: ['在缺乏官方停运声明或持续多日失联核验前，仍标注“异常/高风险观察”而不做武断定性'],
    recommendedAction: [
      '暂停对该服务的任何续费或加购操作，保留账单与异常时间记录。',
      '若业务不能中断，按“备用机场”清单启用已准备好的低成本备用方案，切勿匆忙一次性购买高额年付。',
    ],
    stopCondition: '持续观察 24–72 小时并对照公告更新状态：恢复则记为历史故障，持续无回应则按风险止损处理。',
    relatedArticle: '/knowledge/status-check/',
    relatedArticleTitle: '运营状态四层证据核验框架',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-PK-LOCAL-OR-DEVICE': {
    outcomeId: 'OUT-PK-LOCAL-OR-DEVICE',
    symptomId: 'peak-slowdown',
    statusLevel: '本地优先排查',
    headline: '问题更可能出在本地宽带、Wi-Fi 干扰或设备配置，而非单纯晚高峰拥塞',
    possibleCauses: ['家庭 Wi-Fi 信号干扰或路由器 CPU 瓶颈', '本地宽带本身丢包率高', '客户端 TUN/规则模式配置不当导致 CPU 满载'],
    excludedCauses: ['单纯晚高峰跨境线路拥塞'],
    evidenceNeeded: ['有线直连测速基线', '更换设备后的同节点对照结果'],
    unverifiedNotes: ['待排除本地瓶颈后，仍需分别记录白天与晚高峰节点表现'],
    recommendedAction: [
      '改用网线直连或靠近 5GHz 路由器复测本地宽带基线。',
      '检查路由器或客户端是否同时运行大量下载任务占用上行带宽。',
    ],
    stopCondition: '先修复本地网络与设备瓶颈，再按同条件对照法评估机场线路。',
    relatedArticle: '/troubleshoot/peak-hours/',
    relatedArticleTitle: '晚高峰卡顿排查与同条件对照法',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-PK-CONGESTION': {
    outcomeId: 'OUT-PK-CONGESTION',
    symptomId: 'peak-slowdown',
    statusLevel: '网络拥塞待对照',
    headline: '符合晚高峰线路拥塞特征，建议按多日对照记录评估续费周期',
    possibleCauses: ['当前地区节点晚高峰共享带宽饱和', '运营商晚间跨境出口丢包升高', '单一热门地区（如香港/日本）用户过度集中'],
    excludedCauses: ['全天设备故障', '本地断网'],
    evidenceNeeded: ['至少 3 个晚上的同条件记录（地区、时间、失败率、体感任务）'],
    unverifiedNotes: ['单晚卡顿可能受临时国际路由波动影响，需多日记录区分偶发与常态'],
    recommendedAction: [
      '在晚高峰优先尝试切换负载较低的次热门地区节点（如新加坡、台湾或冷门线路）。',
      '按本站对照模板记录 3–7 天表现；若长期不满足晚间刚需，续费时优先短周期或评估更稳妥方案。',
    ],
    stopCondition: '以多日中位数与失败率为准，不凭单晚一次测速截图仓促换服务。',
    relatedArticle: '/troubleshoot/peak-hours/',
    relatedArticleTitle: '晚高峰卡顿排查与同条件对照法',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-QU-ACCOUNT-SYNC': {
    outcomeId: 'OUT-QU-ACCOUNT-SYNC',
    symptomId: 'quota-unusable',
    statusLevel: '账户或额度待核',
    headline: '账户状态与本地客户端未同步，或触发了设备/有效期边界',
    possibleCauses: ['有剩余流量但套餐总有效期已届满', '刚续费或重置额度后未重新拉取订阅', '超出同时在线设备或并发 IP 规则'],
    excludedCauses: ['全站停运'],
    evidenceNeeded: ['后台套餐到期时间戳', '在线设备记录'],
    unverifiedNotes: ['各商家对“不限设备”与“同时在线公网 IP 数”的定义不同，须逐项核实条款'],
    recommendedAction: [
      '断开其他闲置设备上的代理客户端，重新拉取一次最新订阅。',
      '核对是否存在“流量未用完但有效期已结束”的情况。',
    ],
    stopCondition: '同步后若仍无法连通，回到“全部节点超时”分支排查本地与服务端。',
    relatedArticle: '/troubleshoot/quota/',
    relatedArticleTitle: '流量用完了与重置规则核对',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-QD-USAGE-AUDIT': {
    outcomeId: 'OUT-QD-USAGE-AUDIT',
    symptomId: 'quota-depleted-early',
    statusLevel: '账户或额度待核',
    headline: '高倍率节点、全局代理或后台大流量同步是主要消耗来源',
    possibleCauses: ['2x 以上高倍率节点导致计费流量成倍放大', '开启全局代理让国内视频、网盘或系统更新走代理', '将一次性总量包误以为每月自动刷新'],
    excludedCauses: ['节点故障'],
    evidenceNeeded: ['面板分时段流量消耗明细', '所选节点倍率标签'],
    unverifiedNotes: ['是否支持单独购买流量重置包及价格需在官方结算页核实'],
    recommendedAction: [
      '将客户端切回“规则模式（Rule）”，避免国内大流量与云盘同步误走代理。',
      '用本站“续费试算”中的一次性总量倍率模块核对真实扣减量，注意面板已计费数字不要重复乘倍率。',
    ],
    stopCondition: '核对重置日期（如购买日起每 30 天）后再决定是否加购或调整档位。',
    relatedArticle: '/troubleshoot/quota/',
    relatedArticleTitle: '流量用完了与重置规则核对',
    version: DIAGNOSIS_VERSION,
  },
  'OUT-QD-SUB-LEAK': {
    outcomeId: 'OUT-QD-SUB-LEAK',
    symptomId: 'quota-depleted-early',
    statusLevel: '账户或额度待核',
    headline: '存在订阅链接泄露或后台异常计费风险，建议立即重置订阅',
    possibleCauses: ['曾将订阅链接发给他人或贴入不可信在线转换工具', '闲置设备（如旧手机/路由器）仍在后台持续跑流量', '服务商计费统计异常'],
    excludedCauses: ['单纯节点延迟波动'],
    evidenceNeeded: ['面板异常消耗发生的时间段明细', '重置订阅后的次日流量变化'],
    unverifiedNotes: ['异常扣费能否补回需联系该商家官方工单核实，本站无法代处理任何品牌售后'],
    recommendedAction: [
      '立即在商家官方后台重置订阅链接并修改账户密码，停止在任何陌生网页粘贴订阅地址。',
      '检查家中路由器或备用设备是否仍在自动拉流或测速，重置后观察 24 小时流量明细。',
    ],
    stopCondition: '重置订阅后若仍无故扣减，截留面板明细直接联系商家官方工单。',
    relatedArticle: '/troubleshoot/quota/',
    relatedArticleTitle: '流量用完了与重置规则核对',
    version: DIAGNOSIS_VERSION,
  },
};

export function evaluateDiagnosisPath(
  symptomId: SymptomId,
  answers: Record<string, string>
): {
  currentQuestion: DiagnosisQuestionNode | null;
  outcome: DiagnosisOutcome | null;
  history: Array<{ questionId: string; optionId: string; label: string }>;
} {
  const symptom = DIAGNOSIS_SYMPTOMS.find((s) => s.symptomId === symptomId);
  if (!symptom) {
    throw new Error(`Unknown symptomId: ${symptomId}`);
  }
  const history: Array<{ questionId: string; optionId: string; label: string }> = [];
  let qId: string | null = symptom.firstQuestionId;
  const visited = new Set<string>();

  while (qId) {
    if (visited.has(qId)) {
      throw new Error(`Cycle detected in diagnosis tree at ${qId}`);
    }
    visited.add(qId);
    const node: DiagnosisQuestionNode | undefined = DIAGNOSIS_QUESTIONS[qId];
    if (!node) {
      throw new Error(`Missing question node: ${qId}`);
    }
    const chosenId: string | undefined = answers[qId];
    if (!chosenId) {
      return { currentQuestion: node, outcome: null, history };
    }
    const opt: DiagnosisOption | undefined = node.availableOptions.find((o) => o.optionId === chosenId);
    if (!opt) {
      return { currentQuestion: node, outcome: null, history };
    }
    history.push({ questionId: qId, optionId: opt.optionId, label: opt.label });
    if (opt.outcomeId) {
      const outcome = DIAGNOSIS_OUTCOMES[opt.outcomeId] ?? null;
      return { currentQuestion: null, outcome, history };
    }
    qId = opt.nextQuestion;
  }

  return { currentQuestion: null, outcome: null, history };
}
