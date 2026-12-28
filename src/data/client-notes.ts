export interface ClientUniqueProfile {
  positioning: string;
  keyStrengths: string;
  platformCaveats: string;
  subscriptionTip: string;
  troubleshootTip: string;
}

/**
 * 28 genuinely differentiated, non-templated technical profiles grounded strictly
 * in the verified official client matrix V4.1 (zero fabricated site speed tests).
 */
export const CLIENT_UNIQUE_PROFILES: Record<string, ClientUniqueProfile> = {
  'clash-verge-rev': {
    positioning: '桌面端开源 Mihomo 图形界面主力方案，承接原 Clash for Windows 停更后的绝大多数 YAML 分流用户。',
    keyStrengths: '同时覆盖 Windows、macOS（含 Apple Silicon）与 Linux 桌面发行版，围绕规则组、脚本覆写、代理链以及系统代理/TUN 服务模式构建了较完整的可视化配置流程。',
    platformCaveats: '在 Windows 与 macOS 上启用 TUN 虚拟网卡通常需要安装辅助服务或授予管理员权限；升级主版本前先导出现有 Profiles，避免界面重构导致自定义脚本路径失效。',
    subscriptionTip: '优先使用机场后台明确标注为 Clash / Mihomo YAML 的专用订阅链接，确认是否包含 Rule-Set 远程规则集，不要误把 v2ray Base64 链接粘贴进新建配置栏。',
    troubleshootTip: '若开启 TUN 后本机局域网共享或打印机异常，先核对 Fake-IP / 绕过局域网网段设置；若旧服务模式卡死，可在设置页卸载并重新安装 Service Mode 后重启应用。',
  },
  'v2rayn': {
    positioning: '长期活跃的桌面端多内核管理台，尤其适合需要同时在 Xray 与 sing-box 两套核心间切换的老牌 Windows 及跨平台玩家。',
    keyStrengths: '不绑定单一内核生态，可按节点协议特征灵活选用 Xray-core 或 sing-box 核心；对单条节点链接（VLESS、VMess、Trojan、Shadowsocks）的批量测速与路由编辑透明度较高。',
    platformCaveats: '界面偏工程参数化，新手若误调核心路由或 DNS 模板容易导致国内站点走代理；macOS 与 Linux 版依赖对应运行库，务必核对官方 GitHub Release 的架构后缀（x64 / arm64）。',
    subscriptionTip: '支持 Base64 通用节点订阅及部分 JSON/YAML 转换输入，但导入含有特殊传输层参数的新协议（如 Reality、XHTTP）时，应先将对应内核组件更新至支持该字段的版本。',
    troubleshootTip: '遇到“核心启动失败”或“端口被占用”提示时，先检查任务管理器是否残留 xray.exe 或 sing-box.exe 僵尸进程，确认本地 HTTP/SOCKS 端口未与其他加速工具撞车。',
  },
  'flclash': {
    positioning: '采用统一现代界面覆盖桌面四端与 Android 的轻量 Mihomo 客户端，强调多设备操作一致性。',
    keyStrengths: '在 Windows、macOS、Linux 与 Android 上保持相近的布局与配置概念，降低手机电脑双端切换的学习成本；支持常见 Clash YAML 规则及多订阅并行管理。',
    platformCaveats: '需特别留意上游仓库变更：本次核验原路径 chen08209/FlClash 已跳转至 concord-net/FlClash，排查旧教程或下载更新包时务必认准实际官方发布页以防误下仿冒构建。',
    subscriptionTip: '适合直接导入标准 Clash/Mihomo 订阅；若机场使用定制覆写语法，需确认 FlClash 当前内置 Mihomo 内核版本是否兼容最新字段。',
    troubleshootTip: 'Android 端锁屏断流时检查电池优化白名单与 VPN 始终开启选项；桌面端更新版本后若托盘图标异常，建议先完整退出旧进程再覆盖安装。',
  },
  'clash-nyanpasu': {
    positioning: '偏向高级配置管理与多内核并存探索的桌面客户端，在原 Clash 分支生态中主打配置版本化与开发者友好体验。',
    keyStrengths: '资料记录其支持桌面多内核管理与较精细的策略链、配置文件合并能力，适合需要同时对照多套内核行为或长期维护复杂规则集的进阶桌面用户。',
    platformCaveats: '多内核选择也意味着每个版本附带的发行资产差异较大，Windows、macOS、Linux 安装包须按官方 Release 列表逐项核对对应内核是否随包附带及系统签名要求。',
    subscriptionTip: '建议将机场原订阅与个人自定义覆写规则分离存放，不要直接改动拉取下来的远程源文件，以免下次自动定时更新时覆盖你的手工修改。',
    troubleshootTip: '当切换内核后出现所有节点无法握手，重点核对配置文件里是否存在仅单一内核支持的字段，并先回切到上一个已知正常的核心版本做对照。',
  },
  'hiddify': {
    positioning: '横跨五大主流操作系统（桌面三端 + Android + iOS）的多协议客户端，依托 sing-box 与 Xray 体系面向追求开箱即用的跨平台群体。',
    keyStrengths: '主打简约向导式界面和自动区域预设，对使用通用 URI 订阅及 sing-box JSON 订阅的多设备家庭用户较为友好，覆盖桌面与移动端安装入口。',
    platformCaveats: '不同平台发行版的特性迭代节奏并不完全同步，某些 iOS/macOS 权限细节（如系统网络扩展、按应用分流）与 Android 或 Windows 存在差异，务必以对应平台版本说明为准。',
    subscriptionTip: '如果机场后台未单独列出 Hiddify 按钮，可优先核查其是否支持 sing-box 订阅或通用 Base64 链接；切勿直接混入带 Clash 专有脚本的 YAML 配置文件。',
    troubleshootTip: '导入成功但网页访问慢或提示 DNS 解析异常时，尝试在设置内调整远程 DNS 策略及分流模式（直连国内 vs 全局），避免在局域网或校园网内强制接管本地域名。',
  },
  'karing': {
    positioning: '主打低上手门槛的 sing-box 系跨平台工具，同时兼容常见 Clash 与 sing-box 路由规则表达。',
    keyStrengths: '适合希望在手机、平板和桌面统一使用一套配置逻辑，又不想直接手写繁琐 sing-box JSON 的用户；官方资料明确其支持多套规则集合。',
    platformCaveats: '由于同时桥接两类规则生态，导入复杂第三方 Clash 覆写时可能出现部分高级策略组语法未被完全映射的情况，需在首次使用后逐项核对核心分流是否符合预期。',
    subscriptionTip: '拉取订阅前先确认机场下发的链接类型，并开启自动更新后的节点可用性抽查；对于含特殊加密参数的节点，核对当前版本是否已跟进上游 sing-box 核心。',
    troubleshootTip: '跨端同步备份配置前先脱敏检查是否误将测试节点与过期订阅打包；若某单一平台连接异常，先确认系统代理与内置 DNS 是否被其他安全软件拦截。',
  },
  'clash-mi': {
    positioning: '覆盖 Windows、macOS、Linux、Android 与 iOS 的轻量级 Mihomo 生态客户端，延续简洁移动端与桌面统一操作方向。',
    keyStrengths: '全平台覆盖面广，沿用成熟的 Clash/Mihomo YAML 规则语义，对已有 Mihomo 生态订阅的用户具备极低的迁移摩擦。',
    platformCaveats: '项目处于持续演进中，不同系统的安装包格式、商店分发通道以及最低系统版本要求可能随发行批次调整，下载时须对照官方仓库 Release 说明确认适用架构。',
    subscriptionTip: '优先绑定标准 Mihomo/Clash 订阅地址，首次更新时在直连状态下操作并验证规则组数量与预期地区列表一致。',
    troubleshootTip: '在移动端切换 Wi-Fi 与蜂窝数据时若出现短暂断连，先核查后台保活设置；若导入报语法错，可将错误行号反馈给机场工单或核对 YAML 缩进是否损坏。',
  },
  'clash-party': {
    positioning: '原名 Mihomo Party、现官方已启用 Clash Party 名称的桌面客户端，在三端桌面社区以界面精致与内核更新快著称。',
    keyStrengths: '围绕 Mihomo 内核提供较直观的策略组卡片、流量统计面板、覆写与主题定制能力，旧名称 Mihomo Party 的历史教程依然可以对应识别。',
    platformCaveats: '因项目名称迁移，搜索第三方教程时易混入旧版本截图或失效域名，下载必须以官方当前 GitHub 发布页为准，并留意旧版数据目录升级时的配置备份。',
    subscriptionTip: '直接对接机场提供的 Mihomo/Clash YAML 订阅；若开启了高频率订阅自动更新，建议控制更新间隔（如 12–24 小时），以免触发部分机场面板的请求频控（429/403）。',
    troubleshootTip: '如果更新应用后发现订阅丢失或无法启动，先检查旧品牌名配置目录（mihomo-party）与新目录是否存在路径分离，切勿在未备份前直接清空用户数据文件夹。',
  },
  'v2rayng': {
    positioning: 'Android 端历史最久、生态最广泛的开源 Xray / v2fly 客户端之一，与桌面端 v2rayN 同属经典技术路线但为独立项目。',
    keyStrengths: '安装包轻巧、协议支持跟随上游 Xray 核心迭代迅速，支持分应用代理、单节点编辑、二维码扫码导入和详细的运行日志输出。',
    platformCaveats: '切勿与桌面软件 v2rayN 混为一谈；界面偏向列表式节点操作，默认不提供 Clash 式可视化策略组卡片，且不同 CPU 架构（arm64-v8a / armeabi-v7a）需选择正确 APK。',
    subscriptionTip: '适配通用 Base64 / URI 订阅（如 VMess、VLESS、Trojan、SS），若服务商只提供 Clash YAML 文件则无法直接作为原生订阅导入，需在后台查找通用订阅入口。',
    troubleshootTip: 'Android 国产 ROM 常激进杀后台，建议锁定任务卡片并关闭电池省电限制；遇 TLS 连接超时时先点右上角测试真连接延迟，再查看日志栏的明确报错码。',
  },
  'clash-meta-for-android': {
    positioning: 'MetaCubeX 官方维护的 Android 端 Mihomo（原 Clash Meta）规则隧道客户端，是手机端原生支持 YAML 策略组的标杆。',
    keyStrengths: '包名为 com.github.metacubex.clash.meta，原生承接 Mihomo 生态的新协议与完整分流规则集，非常适合与桌面 Clash Verge Rev 保持同源配置。',
    platformCaveats: '原版 Clash for Android 已停更，务必认准 MetaCubeX 官方仓库下的 Clash Meta for Android，避免误装名称相近且停止维护的旧分支或第三方打包应用。',
    subscriptionTip: '直接填入机场提供的 Clash/Mihomo 订阅 URL 并开启“自动更新”，导入后在“配置”页选中生效条目再返回主页启动隧道。',
    troubleshootTip: '若导入订阅时报“Invalid URL”或解析失败，先检查网址首尾是否多出空格、是否在无代理直连下可访问；开启分应用代理后确保常用浏览器与需要排查的工具未被误排除。',
  },
  'nekobox-android': {
    positioning: '曾以 sing-box 核心在 Android 社区广受欢迎的开源多协议客户端，但当前存在极关键的上游归档与商店安全警示。',
    keyStrengths: '历史版本曾因对 sing-box 协议矩阵跟进较快、界面简洁且支持多种链式代理配置而被大量进阶 Android 用户采用。',
    platformCaveats: '重要风险提示：核验记录显示原项目已于 2026-11-21 归档停更，且原资料记录其同名 Google Play 版本被第三方控制的警告。新用户应审慎评估迁移至仍在活跃维护的替代方案（如 SFA、v2rayNG 或 Clash Meta for Android）。',
    subscriptionTip: '仍在留用旧版本存档的读者须核对现有 APK 来源，且不要再盲目向旧内核强行灌入依赖最新 sing-box 字段的新订阅链接。',
    troubleshootTip: '遇新型协议握手失败、解析崩溃或商店自动更新异常时，直接导出节点备份并转向活跃维护项目，比在归档仓库中强行修补更安全可控。',
  },
  'sing-box-android': {
    positioning: 'sing-box 官方客户端矩阵中的 Android 原生入口（简称 SFA），与上游内核版本同步最为紧密。',
    keyStrengths: '无第三方套壳层，第一时间承接 sing-box 官方 JSON 配置标准、新协议语法及网络栈修复，适合重视纯净来源与标准规范的用户。',
    platformCaveats: '官方客户端高度遵循 sing-box 原始配置结构，界面不以“花哨皮肤”或“内置机场订阅商店”为卖点；首次配置需理解远程配置 URL 与本地 JSON 语法检查。',
    subscriptionTip: '机场后台须明确提供 sing-box JSON 格式订阅链接；若只下发 Clash YAML，则无法直接导入 SFA，必须先确认服务商兼容说明。',
    troubleshootTip: '配置文件报错时务必利用客户端内置的 Check/日志提示定位缺失字段（常见为上游大版本升级导致的出站 DNS 或路由规则字段弃用），对照 sing-box 官方文档迁移。',
  },
  'shadowrocket': {
    positioning: 'iOS 生态知名度极高的商业代理工具，本身不附送任何机场节点或服务，广泛适配多协议与通用节点链接。',
    keyStrengths: '支持扫码、单节点粘贴、通用订阅链接及部分规则模块导入，内存占用相对克制，长期在 App Store 保持高频版本迭代。',
    platformCaveats: '需要非中国大陆区 Apple ID 于 App Store 购买下载；搜索商店时务必核对开发者主体，防范图标与英文拼写极其近似的仿冒付费应用。',
    subscriptionTip: '兼容性最广，可导入 Base64 通用订阅与多种协议 URI；若需要与桌面 Clash 保持复杂策略组高度一致，可一并评估 Stash。',
    troubleshootTip: 'iOS 切回桌面或锁屏后短时断流，先检查系统低电量模式及蜂窝网络自动切换；在“连通性测试”里先区分是 TCP 延迟超时还是目标站点 HTTPS 握手失败。',
  },
  'stash': {
    positioning: 'iOS 平台深度面向 Clash/Mihomo YAML 生态的商业规则代理工具，常被桌面 Clash 用户选为手机端搭档。',
    keyStrengths: '原生承接 Clash/Mihomo 配置文件、规则集合（Rule Providers）与脚本覆写能力，并提供可视化的策略组延迟与请求日志检视。',
    platformCaveats: '属于独立付费 App Store 应用，且高级覆写、协议细节与最低 iOS 版本依赖官方商店当前发布版本，不可仅凭数年前的旧评测推断现行兼容范围。',
    subscriptionTip: '优先使用机场专为 Clash/Mihomo/Stash 生成的 YAML 订阅链接，切忌导入纯 Base64 文本订阅，否则策略组与规则分流优势无法发挥。',
    troubleshootTip: '导入大型规则集导致内存占用偏高或被系统杀进程时，适当精简不必要的广告屏蔽大字典；如遇订阅更新 403，可在请求头中核对是否被旧 User-Agent 拦截。',
  },
  'quantumult-x': {
    positioning: 'iOS 生态老牌高端网络工具，主打深度自定义重写（Rewrite）、MITM 调试与复杂规则脚本生态。',
    keyStrengths: '适合拥有一定网络基础、习惯维护精细分流策略与请求调试规则的苹果用户；应用内结构清晰，工具箱属性强。',
    platformCaveats: '配置语法与 Clash/sing-box 均不相同，需使用专属 Quantumult X 格式订阅或合规重写资源；购买与下载务必认准官方 App Store 产品页。',
    subscriptionTip: '使用机场后台专门标明的 Quantumult X（或“圈X”）订阅地址；在未理解证书风险前，切勿盲目开启针对银行、支付类域名的 HTTPS 解密调试。',
    troubleshootTip: '当出现节点列表为空或语法报警告时，重点检查远程分流引用 URL 是否失效；若某些新传输层协议无法识别，须对照商店最新更新日志确认支持列表。',
  },
  'surge-ios': {
    positioning: '面向专业网络调试与高阶代理需求用户的苹果旗舰工具（Surge 5），采用应用内购买/授权体系。',
    keyStrengths: '提供业界领先的请求抓包检查、精细 DNS 映射、模块化规则与跨设备协同潜力，不只是简单的节点开关软件。',
    platformCaveats: '授权成本显著高于轻量工具，具体功能解锁边界（如增强模式、特定协议或模块特性）依地区和订阅/买断档位而异，选购前需逐项核对官方说明。',
    subscriptionTip: '需要机场明确输出 Surge 兼容托管配置或节点段列表；不要直接将 Mihomo YAML 或 sing-box JSON 粘贴进 Surge 配置文件。',
    troubleshootTip: '启用复杂增强规则导致个别国内 App 无法联网时，先使用 Built-in Dashboard 查看具体请求命中了哪条拒绝或错误策略，再添加针对性的直连豁免。',
  },
  'sing-box-ios': {
    positioning: 'sing-box 官方 Apple 平台矩阵中的 iOS 入口（简称 SFI，与 macOS 的 SFM、tvOS 的 SFT 同源）。',
    keyStrengths: '直接基于官方 sing-box 内核构建，与桌面/Android 同源 JSON 配置体系保持一致，非常适合跨全平台追求标准协议的苹果用户。',
    platformCaveats: '官方 Apple 分发入口与 App Store 商店名称可能随政策调整而变动，必须以 sing-box 官方 Apple 平台文档列出的现行入口为准，切勿搜索下载第三方山寨同名应用。',
    subscriptionTip: '要求机场提供合规且匹配当前 sing-box 主版本的 JSON 订阅；每次遇到上游大版本变更时先备份旧 JSON，以防旧语法字段被移除。',
    troubleshootTip: '如果 iPhone 上隧道启动即闪退或无流量，检查系统 VPN 描述文件冲突（卸载同时挂着的其他旧测试 VPN 配置）并打开应用内 Log 查看字段解析报错。',
  },
  'streisand': {
    positioning: 'App Store 上架的免费多协议代理工具之一，资料记录其覆盖 VLESS、VMess、Trojan 与 Hysteria 等主流协议家族。',
    keyStrengths: '适合希望在 iOS 上以较低门槛测试新协议或导入常见节点链接的用户，界面清爽、不捆绑自带机场推广。',
    platformCaveats: '商店简介列举的协议名称可能跨多个子版本迭代，具体某一细分传输层选项（如 Reality 变体或新版本 Hysteria 参数）须以当前安装版本实测为准。',
    subscriptionTip: '支持导入通用 URI 订阅链接及单节点二维码；若需完整 Clash 复杂 YAML 分流脚本，建议另行比较 Stash 或支持规则生态的工具。',
    troubleshootTip: '出现部分节点可连而个别 Hysteria 节点超时，重点排查 UDP 端口是否受当前 Wi-Fi/蜂窝网络限速或封锁，并尝试切换到常规 TLS 协议做对照。',
  },
  'potatso': {
    positioning: '早期 iOS 生态知名代理客户端之一，最新核验商店资料显示其转向兼容 Mihomo（Clash）生态并采用订阅或买断计费。',
    keyStrengths: '适合老苹果用户识别历史资料的同时查看其向 Mihomo 兼容方向的转型，提供月订阅、年订阅或一次性购买等多种授权选项。',
    platformCaveats: '历史上关于 Potatso 的旧教程多围绕早期 Shadowsocks/SSR 协议，与当前商店版本说明存在代际差异，切勿照搬数年前的截图配置或盲目付费订阅。',
    subscriptionTip: '购买应用内授权前，先核对商店最新更新日期与机场提供的 Mihomo/Clash 订阅是否真实适配当前界面。',
    troubleshootTip: '如果导入订阅后分流异常或报错，优先比对官方现行支持字段，避免混用过时的历史旧格式配置文件。',
  },
  'oneclick': {
    positioning: '面向极简上手体验的 iOS 轻量代理工具，商店资料列出 Shadowsocks、Trojan、VMess 及订阅链接能力。',
    keyStrengths: '步骤少、界面直观，对只需快速导入少量常规节点并在移动网络下开关代理的轻度用户较为友好。',
    platformCaveats: '定位偏基础工具，不主打复杂 YAML 脚本覆写或深度抓包调试；在新型实验协议的跟进速度上需以商店最新发行说明核对。',
    subscriptionTip: '导入前先核实机场是否仍提供 Shadowsocks/Trojan/VMess 通用订阅分支，若机场仅保留最新 sing-box 或 VLESS Reality 专有配置则可能不适配。',
    troubleshootTip: '当更新订阅后节点不显示或连接失败，检查链接是否误用了 Clash YAML 专用格式，并与支持更广协议的工具做交叉验证。',
  },
  'surge-mac': {
    positioning: 'macOS 桌面端专业级代理、增强模式与 HTTP/HTTPS 调试工具，官方明确其并非通过 Mac App Store 分发。',
    keyStrengths: '深度契合 macOS 系统网络栈，兼具网关/增强模式接管、实时请求检视、精细 DNS 解析与稳定长期运维能力，是苹果桌面高阶工作流标杆。',
    platformCaveats: '下载与授权购买必须仅认准官方站点及官方 FAQ 说明，切勿在非官方论坛或搜索引擎广告中下载破解安装包（极易夹带木马窃取本地密钥与浏览器凭据）。',
    subscriptionTip: '建议绑定机场专属 Surge 格式配置，并将公司内网域名、开发本地回环地址及私有 SSH 路由提前写入直连跳过列表。',
    troubleshootTip: '更新 macOS 大版本后若 Enhanced Mode 无法接管命令行流量，检查系统辅助工具授权与防火墙权限，并使用主界面内置诊断核验 DNS 响应链。',
  },
  'sing-box-macos': {
    positioning: 'sing-box 官方 Apple 平台客户端矩阵的 macOS 版本（简称 SFM），保持与上游核心同构同源。',
    keyStrengths: '在 macOS 上无需依赖第三方封装层即可直接运行官方 sing-box 引擎，支持标准 JSON 配置与统一 Apple 生态体验。',
    platformCaveats: '安装渠道、签名机制及 Apple Silicon / Intel CPU 架构包体差异以官方 Apple 文档与发布资产为准，注意核对 macOS 系统最低版本号。',
    subscriptionTip: '确保机场输出与当前 SFM 主版本兼容的 sing-box JSON 订阅；不建议手动混入来源不明且版本错配的第三方远程规则 JSON。',
    troubleshootTip: '开启系统 TUN 接管后若本地开发服务器或 Docker 通信受阻，在配置路由段内补充局域网与容器子网的 direct 豁免规则，并查看运行日志定位阻断来源。',
  },
  'v2raya': {
    positioning: '以 Web 浏览器界面管理 Xray 系核心的跨平台代理客户端，在 Linux 服务器、NAS 与 OpenWrt 轻量网关场景颇具特色。',
    keyStrengths: '特别适合无桌面环境的 Linux 主机或旁路由，只需浏览器打开本地管理端口即可完成订阅更新、节点切换与透明代理开关。',
    platformCaveats: '默认管理端口绝对不要裸露在公网访问，否则等价于将代理节点与配置控制权完全暴露；透明代理能力在 Windows、macOS 与 Linux 上差异极大，需逐项按官方文档核对。',
    subscriptionTip: '兼容通用 Base64/URI 订阅，导入后记得手动勾选“启用规则分流”并测试国内外域名解析是否正常分离。',
    troubleshootTip: 'Linux 上开启透明代理后若出现 DNS 回环或 Docker 拉镜像超时，先检查 iptables/nftables 规则冲突及系统 systemd-resolved 监听端口。',
  },
  'sing-box-desktop': {
    positioning: 'sing-box 官方图形客户端目录明确列出的 Windows 与 Linux 桌面端入口，面向追求官方纯净构建的桌面用户。',
    keyStrengths: '消除早期 Linux/Windows 用户只能纯命令行操作 sing-box 的门槛，直接跟随官方核心迭代，避免第三方套壳延迟或夹带广告。',
    platformCaveats: '当前官方目录主要明确 Windows 与 Linux 桌面入口（macOS 请走独立的 SFM 入口）；具体安装包格式、系统依赖与功能覆盖需按对应版本发行说明确认。',
    subscriptionTip: '直接对接机场提供的 sing-box JSON 订阅；如服务商仅维护 Clash YAML，则应改选 Clash Verge Rev 或等待服务商补充 JSON 输出。',
    troubleshootTip: '首次启动报错或节点测速无响应时，检查配置文件 JSON 格式完整性与系统防火墙是否允许核心进程访问外部端口。',
  },
  'openclash': {
    positioning: 'OpenWrt 软路由生态最经典、用户基数最大的 Clash/Mihomo 透明代理插件，适合全屋统一分流场景。',
    keyStrengths: '提供高度丰富的 LuCI 可视化选项（Fake-IP、Redir-Host、定时更新、自定义覆写、面板集成），能覆盖绝大多数家庭路由器精细分流需求。',
    platformCaveats: '功能庞杂且对路由器闪存、内存及内核版本有一定要求；安装前必须确认固件属于 firewall3（iptables）还是 firewall4（nftables），切勿在老旧低配硬件强行开启大规则集。',
    subscriptionTip: '直接填入机场提供的 Clash/Mihomo 订阅 URL；在软路由场景下务必排除 NAS PT 下载、系统更新及国内大流量设备，防止全家设备误烧高倍率流量。',
    troubleshootTip: '配置保存后全家断网时，通过路由器局域网 IP 登录后立即关闭 OpenClash 插件并重启 dnsmasq/network；排查问题优先看 plugins 内核运行日志与 Fake-IP DNS 冲突。',
  },
  'passwall2': {
    positioning: 'OpenWrt 生态中另一大主力 LuCI 代理应用，强调基于 Xray 与 sing-box 的精细访问控制与分流灵活性。',
    keyStrengths: '支持多协议与节点组灵活编排，可按局域网设备 IP、MAC 地址或域名清单制定差异化分流策略，适合家中既有办公设备又有智能家居的复杂场景。',
    platformCaveats: '安装包与依赖组件（如 xray-core、sing-box、chinadns-ng 等）较多，升级固件或跨架构安装时必须严格对应 OpenWrt 版本号与 CPU 架构（x86_64 / aarch64 等）。',
    subscriptionTip: '可对接通用 Base64/URI 订阅或节点单链；更新订阅后核对节点分组和默认 DNS 分流规则是否仍保持在有效节点上。',
    troubleshootTip: '若部分局域网终端能出国而另一些完全断网，重点检查“访问控制”列表与终端是否开启了私有 DNS（DoH/DoT）绕过软路由 DNS 接管。',
  },
  'nikki': {
    positioning: '面向新一代 OpenWrt 固件设计的现代 Mihomo 透明代理插件，架构更精简、与现代 nftables 生态深度契合。',
    keyStrengths: '抛弃历史包袱，配置逻辑清爽直观，对熟悉 Mihomo YAML 标准的用户几乎可以无缝迁入软路由环境。',
    platformCaveats: '具有明确硬性前置门槛：核验项目 README 要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且必须为 firewall4 环境，老固件用户不可强行安装。',
    subscriptionTip: '使用机场原生 Mihomo/Clash 订阅即可快速接入，建议搭配轻量规则集合并在重启前先做语法校验。',
    troubleshootTip: '安装失败或启动报 nft 错误时，第一步永远是执行命令核对固件版本、内核版本与 firewall4 组件完整性，不要盲目覆盖第三方 ipk 依赖。',
  },
  'homeproxy': {
    positioning: '定位 ImmortalWrt 的官方集成级 sing-box 透明代理前端，明确面向 ARM64 与 AMD64 架构设备。',
    keyStrengths: '与 ImmortalWrt 固件高度原生整合，界面简洁、依赖相对干净，直接受益于 sing-box 统一核心与现代内核特性。',
    platformCaveats: '不能笼统描述为“适配全部 OpenWrt 设备”——核验说明明确限定 ImmortalWrt 与 ARM64/AMD64 架构，老旧 MIPS 路由器或非 ImmortalWrt 分支须改看其他插件。',
    subscriptionTip: '对接 sing-box 兼容节点订阅，导入前确认节点协议是否全部受当前内置 sing-box 版本支持。',
    troubleshootTip: '配置切换后若出现异常，先在 LuCI 界面停用 HomeProxy 恢复直连并查看系统 logread 输出，确认是否因旧固件残留规则或其他插件抢占 TPROXY 端口引起。',
  },
};
