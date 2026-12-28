## 六大平台选型地图：从桌面端到移动端与 OpenWrt 路由器的精准匹配

在代理软件生态高度分化的今天，选错客户端不仅会带来界面难用、耗电偏高等小麻烦，更常见的是直接引发“明明节点正常、订阅却解析报错”、“浏览器能上但终端工具断网”或“新协议字段无法识别”等深层兼容性故障。本站的 28 款官方核验客户端清单覆盖了 <strong>Windows、macOS、Linux、Android、iOS 以及 OpenWrt 路由器</strong> 六大平台。科学选型的第一步，不是跟风搜索“哪个最好用”，而是先明确自己的主力操作系统、常用订阅下发格式以及是否需要多设备统一操作习惯。

在 <strong>Windows 桌面端</strong>，生态选择最为丰富，核心分化为 Mihomo（Clash Meta）阵营与 sing-box / Xray 阵营。如果服务商原生提供标准 Clash YAML 订阅并带有现成的策略组与分流规则，优先考虑活跃维护的 [Clash Verge Rev](/clients/clash-verge-rev/)、[Mihomo Party](/clients/clash-party/)、[Clash Nyanpasu](/clients/clash-nyanpasu/) 或跨平台轻量化的 [FlClash](/clients/flclash/)；如果习惯使用通用节点列表、V2Ray/Xray 原始链接或需要自由切换 Xray 与 sing-box 双核心，[v2rayN](/clients/v2rayn/) 是 Windows 平台久经考验的经典主力；追求现代原生单核与极简配置的用户则可评估官方 [sing-box for Desktop](/clients/sing-box-desktop/)、多平台合一的 [Hiddify](/clients/hiddify/) 或双内核支持灵活的 [Karing](/clients/karing/)。

在 <strong>macOS 桌面端</strong>，除了与 Windows 体验高度一致的跨平台工具（如 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Mihomo Party](/clients/clash-party/)、[v2rayN](/clients/v2rayn/) 与 [Hiddify](/clients/hiddify/)）之外，Apple 生态还拥有深度融合系统网络扩展（Network Extension）的原生客户端选择：对于追求精细抓包调试、复杂重写规则与极低系统占用的进阶开发者，闭源商业套件 [Surge Mac](/clients/surge-mac/) 拥有极强的网络工程能力；若偏爱官方原生 Swift 界面且订阅已适配 sing-box JSON 规范，可选择官方出品的 [SFM（sing-box for macOS）](/clients/sing-box-macos/)。

在 <strong>Linux 桌面与服务器环境</strong>，用户通常更看重无头运行（Headless）、命令行可控性以及对 `systemd` 服务和透明代理的友好度。桌面发行版可直接使用 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或 [sing-box for Desktop](/clients/sing-box-desktop/)；如果是在局域网主机或轻量 Linux 服务器上希望通过浏览器 WebUI 远程管理代理分流，[v2rayA](/clients/v2raya/) 则是极具实用价值的架构方案。

在 <strong>Android 移动端</strong>，选型重心在于后台保活稳定性、电池能耗控制与协议全覆盖。偏向通用节点与 Xray 协议的用户几乎都熟悉 [v2rayNG](/clients/v2rayng/)；偏向 Clash YAML 订阅与规则分流的用户可在 [Clash Meta for Android](/clients/clash-meta-for-android/) 与跨平台界面统一的 [FlClash](/clients/flclash/) 之间取舍；若需要原生 sing-box 协议支持（如 Hysteria2、TUIC 与现代规则集），官方 [SFA（sing-box for Android）](/clients/sing-box-android/)、[NekoBox for Android](/clients/nekobox-android/) 以及全平台同源的 [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 都能提供稳定支撑。

在 <strong>iOS 移动端</strong>，由于系统强制通过 App Store 分发且沙盒内存限制严格（Packet Tunnel Provider 通常有严格的内存红线），闭源成熟商业客户端长期占据主流：性价比高、协议兼容最广的通用入门主力是 [Shadowrocket](/clients/shadowrocket/)；如果桌面端重度依赖 Clash YAML 规则并希望在手机上几乎零成本无缝复用同一套配置，[Stash](/clients/stash/) 的体验衔接最为顺滑；偏好精细分流脚本与网络调试的进阶用户常选 [Quantumult X](/clients/quantumult-x/) 或 [Surge 5](/clients/surge-ios/)；而坚持使用纯正 sing-box 生态的苹果用户则可直接采用官方 [SFI（sing-box for iOS）](/clients/sing-box-ios/)，或免费开源系跨端方案 [Karing](/clients/karing/)、[Hiddify](/clients/hiddify/)。

在 <strong>OpenWrt 路由器与旁路由环境</strong>，选型不仅要看软件功能，更要严密核对硬件 Flash 闪存空间、内存大小与 CPU 架构：Clash/Mihomo 生态下最经典的是功能完备的 [OpenClash](/clients/openclash/)，而追求新一代 `nftables` 原生透明代理与轻量简洁的用户近年来常转向 [Nikki](/clients/nikki/)；如果偏好轻量高速的 sing-box 体系，[HomeProxy](/clients/homeproxy/) 与官方架构深度契合；需要同时兼容 Xray 与 sing-box 并精细管理多路分流的路由器玩家，则往往会选择 [PassWall2](/clients/passwall2/)。需要特别提醒的是，在路由端部署代理务必关注晚高峰多设备并发时的 CPU 负载，避免将路由器算力瓶颈误判为线路故障（详见 [晚高峰测速与硬件瓶颈排查](/troubleshoot/peak-hours/)）。

## 四大内核生态工程对比：Mihomo、sing-box、Xray 与闭源自研引擎

界面皮肤千差万别，真正决定“你的订阅能不能顺利解析、新协议能不能握手成功、高并发下内存在不爆炸”的，是客户端胸腔里跳动的 <strong>底层代理内核</strong>。目前 28 款官方核验客户端背后，归根结底归属于四大主流内核生态，各有鲜明的工程优势与边界：

- <strong>Mihomo（原 Clash.Meta）生态</strong>：代表客户端包括 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Mihomo Party](/clients/clash-party/)、[Clash Meta for Android](/clients/clash-meta-for-android/)、[OpenClash](/clients/openclash/) 与 [Nikki](/clients/nikki/)。其最大工程优势在于 <strong>YAML 声明式配置文件极度成熟</strong>，策略组（URLTest、Fallback、Load-Balance）、Rule-Providers 外部规则集以及 Fake-IP 模式在中文代理生态中拥有最广泛的机场原生支持，上手几乎无需手动转换订阅。其注意点在于早期停更的旧版 Clash Premium 内核已完全落后，必须认准活跃维护的 Mihomo 内核，否则极易在新协议（如 VLESS-Reality、Hysteria2）上直接报错。
- <strong>sing-box 生态</strong>：代表客户端包括官方四端 [sing-box for Desktop](/clients/sing-box-desktop/)、[SFM](/clients/sing-box-macos/)、[SFA](/clients/sing-box-android/)、[SFI](/clients/sing-box-ios/)，以及 [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[NekoBox for Android](/clients/nekobox-android/)、[HomeProxy](/clients/homeproxy/) 与双核支持的 [v2rayN](/clients/v2rayn/)、[PassWall2](/clients/passwall2/)。sing-box 的核心特点是 <strong>统一模块化架构、原生 JSON 强校验配置、极低的内存占用与前瞻性的协议覆盖</strong>，特别适合在内存受限的 iOS 扩展与 OpenWrt 路由器上运行。其门槛在于版本演进中偶有破坏性配置字段变更（Deprecated 字段移除），因此升级大版本时务必留意配置语法兼容性与回退预案。
- <strong>Xray / V2Ray 生态</strong>：代表客户端包括 [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/)、[v2rayA](/clients/v2raya/) 与 [PassWall2](/clients/passwall2/) 等。作为 VLESS 与 XTLS-Reality 协议的策源地，Xray 内核在 <strong>原生新协议落地速度与单节点原始连接稳定性</strong> 上具备天然优势，且节点分享链接（Base64 通用订阅）结构轻量直观。但在多层级自动测速策略组与复杂企业级规则编排方面，通常依赖上层客户端 GUI 辅助生成路由规则。
- <strong>闭源 / 自研商业代理引擎</strong>：代表客户端集中在 Apple 生态，包括 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Surge 5](/clients/surge-ios/) 与 [Surge Mac](/clients/surge-mac/)。这类客户端的底层网络栈大多用 C/C++/Swift 深度定制，针对 iOS/macOS 的低内存沙盒、电量控制与原生系统 API 做了极致调优，并且附带强大的 MITM 调试、脚本重写与网络观测能力；缺点是闭源且大多为付费买断或订阅制，跨平台（Windows/Android）迁移时无法直接沿用同一套软件，需要维护多套配置习惯。

## 跨生态订阅格式迁移的五大典型陷阱与规避方案

当用户换新手机、从 Windows 切到 macOS，或者想把 Clash 订阅迁移到 sing-box / Shadowrocket 时，最常触发“订阅导入失败”或“导入后全部超时”的窘境。追根溯源，绝大多数失败都落在了以下五个跨格式迁移陷阱之中：

1. <strong>盲目使用陌生在线订阅转换网站导致凭据泄密</strong>：不同内核要求不同的订阅格式（例如 Clash 要 YAML、sing-box 要 JSON、v2rayNG 要 Base64 节点列表）。不少用户顺手搜一个陌生网页版“在线订阅转换”，把带真实 token 的订阅链接直接贴进去，无异于将账户明文拱手让人。正确做法是 <strong>优先在服务商官方后台直接复制对应客户端的原生专用订阅链接</strong>（或通过客户端自定义 `User-Agent` 触发官方服务端自动下发适配格式）；若必须转换，仅使用经核验的本地客户端内置解析能力或完全离线自建转换工具。
2. <strong>忽略 User-Agent 识别机制引发下发错配</strong>：现代订阅服务端通常会根据请求头中的 `User-Agent`（例如 `clash-verge`、`Shadowrocket`、`sing-box`）动态决定返回 YAML、Base64 还是 JSON 格式。如果用户拿一个伪装或老旧 UA 的客户端去拉取订阅，服务端可能下发不匹配的格式，导致解析报错或返回空列表。核对 UA 设置是解决 [订阅更新失败](/troubleshoot/subscription/) 的关键一步。
3. <strong>新旧内核字段不兼容造成“静默丢节点”</strong>：比如订阅中下发了 `reality-opts`、`flow: xtls-rprx-vision` 或 `hysteria2` 参数，而你导入到了多年未更新的旧版客户端中。部分旧客户端不会明确报错，而是悄悄把不认识的节点全部过滤掉，让你误以为“机场把节点删光了”。定期核对内核版本是否支持目标协议，能瞬间避开这类误判。
4. <strong>规则集（Rule-Set）体积过大触发移动端内存溢出（OOM）</strong>：在桌面端内存动辄 16 GB，加载十几万条 GEOIP/GEOSITE 规则毫无压力；但若将同一套臃肿配置原封不动照搬到 iOS 端（受限于苹果 Network Extension 严格的 50 MB 级内存红线），就会引发隧道频繁崩溃重启、切后台掉线。在移动端迁移时，应选用精简规则集或开启客户端自带的二进制 SRS/MRS 轻量规则格式。
5. <strong>分流兜底策略（FINAL / MATCH）方向搞反</strong>：迁移配置时如果疏忽了默认规则方向（黑名单模式默认直连 vs 白名单模式默认走代理），轻则出现部分国内网站变慢、网银无法登录，重则导致大文件下载和系统更新全部走代理，在几小时内把套餐流量消耗一空（参见 [流量配额异常排查](/troubleshoot/quota/)）。

## TUN 虚拟网卡、系统代理与防 DNS 泄漏的底层协作机制

理解“系统代理（System Proxy）”与“TUN 虚拟网卡（Virtual NIC）”的区别，是从普通用户迈向稳健排障者的分水岭。很多时候你以为客户端坏了，其实只是没选对流量接管层。

<strong>系统代理模式</strong> 工作在操作系统的应用层环境变量之上，它在本地监听一个 HTTP/SOCKS5 端口（常见如 `127.0.0.1:7890` 或 `10808`），并告诉浏览器等“乖巧遵守系统代理设置”的应用把流量发往该端口。它的优点是开销极低、不修改系统底层路由表、几乎不会与公司 VPN 或局域网设备打架；缺点是 <strong>大量非浏览器应用（如终端 CLI、Git、Docker、部分桌面客户端、UDP 游戏与语音软件）默认完全无视系统代理</strong>，结果出现“浏览器能通、命令行全挂”的割裂现象。

<strong>TUN 虚拟网卡模式</strong> 则深入操作系统网络层（Layer 3），在系统里虚拟出一块网卡并接管默认路由，把所有进出设备的 TCP、UDP 与 ICMP 数据包统一捕获并交给代理内核按规则分流。它的优点是 <strong>全局接管能力彻底，能够无缝覆盖终端、开发工具和 UDP 应用</strong>；缺点则是需要管理员/系统服务权限（Windows 下常需安装 Service Mode、macOS 需授权系统扩展），且如果同时开启了两个客户端的 TUN、或者叠加了企业 VPN/杀毒软件网络驱动，极易引发路由环路与全网断连。

与接管模式紧密相连的是 <strong>DNS 解析与防泄漏机制</strong>。如果你开启了代理，却依然让本地宽带运营商的普通明文 DNS 去解析海外域名，不仅容易遭遇 DNS 污染导致访问失败，还会在分流阶段触发“错误 IP 匹配”（把本该走代理的域名解析成错误结果，或者让海外代理节点拿到就近的国内 CDN 节点反而绕远路）。规范的做法是在主流客户端中启用经过加密的远程 DNS（如 DoH / DoT）与合理的 Fake-IP 或 Redir-Host 分流策略：国内域名交由可信国内加密 DNS 解析直连，海外域名交由代理隧道远端解析，既防止本地 DNS 泄漏，又能显著降低网页首包延迟。如果在切换 TUN 与 DNS 配置后突发全线超时，请按 [节点全部超时排查手册](/troubleshoot/all-timeout/) 立即还原单模式测试。

## 官方可信渠道下载校验与防范“山寨篡改版”客户端红线

近年来，针对中文用户的搜索引擎钓鱼广告与高仿开源仓库层出不穷：骗子会买下热门客户端名称的相似域名，或者在 GitHub 注册高仿账号上传打包了木马的“绿色中文增强版”安装包。一旦用户从非官方站点下载安装了被篡改的客户端，轻则订阅链接被后台静默上传盗刷流量，重则剪贴板钱包地址被劫持、浏览器 Cookie 与本地凭据全面失守。

因此，在获取和更新任何代理客户端时，务必恪守四条防钓鱼核验纪律：

- <strong>拒绝搜索引擎首条广告与来路不明网盘包</strong>：绝不通过泛搜索结果中的“高速下载器”或陌生教程附带的第三方网盘压缩包获取安装包。始终从本项目 [机场客户端兼容矩阵](/knowledge/client-compatibility/) 中核对过的唯一官方 GitHub Release、官方网站或正版 App Store 页面下载。
- <strong>核验仓库所有者、发布历史与签名哈希</strong>：在 GitHub 下载发行版时，仔细核对组织/作者拼写（警惕仅相差一个字母的高仿仓库），核对 Release 页面公布的 `SHA256SUMS` 校验和与本地下载文件的哈希值是否完全一致，并在 macOS/Windows 上留意系统代码签名提示。
- <strong>警惕“自带免费节点”的魔改打包端</strong>：凡是宣称“内置永久免费高速线路”、“免配置一键加速”的第三方二次打包客户端，背后几乎都隐藏着流量劫持或中间人窃听风险，务必远离。
- <strong>分离测试与主用环境</strong>：升级大版本客户端前，先导出当前稳定可用的配置文件与自定义规则做好本地备份，再执行覆盖安装，确保一旦新版出现兼容回归可以立刻回退（完整演练见 [使用教程与回退手册](/guides/)）。

## 兼容验证口径与排障联动入口

遵循 jichangpulse.com（机场脉搏）的公开证据原则，本站客户端矩阵严格区分 <strong>“官方公开声明特性”</strong> 与 <strong>“本站实机验证状态”</strong>。对于尚未在本站受控环境中逐一实测跑通的特定平台、特定协议组合或客户端版本，页面均坦诚标注为 <strong>暂未实测</strong>，绝不将文档宣传包装成实机跑分，也不虚构任何客户端吞吐对比图表。

若你在选型或切换客户端后遇到异常，可按以下路径快速衔接对应专题：导入订阅报错或节点丢失，请查阅 [订阅更新失败排障](/troubleshoot/subscription/)；切换内核后全节点超时，请对照 [节点全部超时 7 步指南](/troubleshoot/all-timeout/)；不确定是客户端模式还是线路问题，可使用本地零上传的 [7 症状故障诊断工具](/tools/diagnosis/) 与 [故障排查总入口](/troubleshoot/)；若需要系统对比更换客户端前后的真实速率变化，请依照 [机场测速方法论](/knowledge/speed-test/) 与 [稳定性评估标准](/stability/) 在同一宽带下执行本地配对记录。
