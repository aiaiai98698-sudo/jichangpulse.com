## OpenWrt 软路由四大插件横向定位：先看固件底座，再选功能

在 OpenWrt 生态里，新手最常问的一句话是“OpenClash、PassWall2、Nikki 和 HomeProxy 到底哪个最好用？”然而在真实路由器运维里，并不存在脱离硬件与固件版本的“万能第一名”。选错插件最常见的后果不是速度差一点点，而是 <strong>防火墙后端不兼容导致装不上、闪存写爆无法保存配置、内存溢出引发反复重启，或者一次误配置把全家彻底断网</strong>。

从架构定位看，这四款主流方案各自对应不同的内核路线与目标用户：

| 插件方案 | 核心底座 | 防火墙与固件门槛 | 资源占用与上手倾向 | 适合的典型场景 |
| --- | --- | --- | --- | --- |
| [OpenClash](/clients/openclash/) | Mihomo (Clash Meta) 内核 | 兼容较广（iptables / nftables 分支依赖不同），依赖包多 | 闪存与内存开销相对较高；规则可视化面板丰富，配置项密集 | 已有较充裕 x86/ARM 软路由资源、习惯 Clash YAML 规则生态的用户 |
| [PassWall2](/clients/passwall2/) | Xray / sing-box 等多核心 | 需与固件防火墙栈（fw3/fw4）及对应 TProxy/Redirect 模块匹配 | 中等至较高（取决于同时安装的辅助核心数量）；多节点分流灵活 | 希望按节点/分组精细编排、需要多核心组合兼容的进阶玩家 |
| [Nikki](/clients/nikki/) | Mihomo (Clash Meta) 内核 | <strong>明确要求 OpenWrt 24.10 及以上版本与 firewall4 (nftables)</strong> | 结构更精简现代，贴近原生 nftables 转发模型；上手简洁 | 新刷官方 OpenWrt 24.10+ 且偏好原生 nftables 与轻量化管理的用户 |
| [HomeProxy](/clients/homeproxy/) | sing-box 内核 | 面向基于 firewall4 (nftables) 的现代 OpenWrt 发行版 | 相对精简统一，单核承担代理与 DNS 路由；界面清爽 | 倾向官方 sing-box 原生生态、追求单一核心低复杂度维护的路由用户 |

一句话选型原则：<strong>先查你的 OpenWrt 大版本号和防火墙底座，再查可用闪存与内存，最后才对比界面与规则习惯</strong>。

## firewall3 (iptables) 与 firewall4 (nftables)：为什么装错直接断网

理解 OpenWrt 软路由兼容性的第一道分水岭，是 <strong>`firewall3`（iptables）与 `firewall4`（nftables）</strong> 的代际切换。OpenWrt 从 22.03 起全面将默认防火墙从传统的 `firewall3 + iptables` 迁移到了基于现代 Linux 内核的 `firewall4 + nftables`。二者在透明代理劫持流量（Redirect、TProxy、TUN）、标记数据包（fwmark）以及与系统原生策略联动时的语法和内核模块完全不同。

在实际部署中，最容易踩的坑有三类：

- <strong>在 24.10+ 纯 fw4 系统上硬装依赖 iptables 的旧包</strong>：系统缺少 `iptables-mod-tproxy` 或存在 `iptables-nft` 转换层冲突，结果插件表面显示“已运行”，实际上局域网流量要么完全没进代理，要么被重复标记后在内核层直接丢弃；
- <strong>忽视 Nikki 的版本硬门槛</strong>：[Nikki](/clients/nikki/) 是专门为现代原生 nftables 架构打造的 Mihomo 管理前端，<strong>官方明确要求 OpenWrt 24.10 及以上（firewall4）</strong>。如果你手头还是 21.02、旧版 LEDE 或第三方魔改 fw3 固件，强行安装 Nikki 不仅会出现依赖缺失，还可能导致启动脚本解析防火墙规则失败；
- <strong>双代理插件混装打架</strong>：同一台路由器上同时启用 [OpenClash](/clients/openclash/) 与 [PassWall2](/clients/passwall2/)，或者同时开着 [HomeProxy](/clients/homeproxy/) 和其他透明代理/去广告 DNS 劫持插件，会导致多组 nftables/iptables 链抢占 `53` 端口 DNS 与转发钩子，轻则解析错乱，重则整个局域网回环失联。

动手安装前，只需通过 SSH 执行基础只读检查确认版本：查看 `/etc/openwrt_release` 确认发行版本号，并核查 `fw4` 是否处于默认启用状态（而非 `fw3`）。确认“单一固件底座 + 单一透明代理插件”这条底线后，一半以上的疑难杂症都会从根源消失。

## 闪存与内存预算：老旧硬路由与 x86/ARM 软路由的分界线

代理插件能不能“跑起来”只是第一步，能不能在全家 7×24 小时在线的情况下 <strong>不 OOM（内存溢出）、不撑爆 Overlay 分区</strong>，取决于你对硬件预算的清醒判断。

软路由的资源消耗主要来自四部分：插件前端与 Lua/uCode 脚本体积、核心二进制文件（如 Mihomo、sing-box 或 Xray）、GeoIP/GeoSite 规则数据库与订阅缓存，以及运行期 Go/内核转发所需的常驻内存与连接跟踪表。

- <strong>16MB 闪存 / 128MB 内存及以下的入门硬路由</strong>：通常不适合直接塞下完整的 [OpenClash](/clients/openclash/) 全家桶或多核心版 [PassWall2](/clients/passwall2/)。不仅安装核心和规则数据库后 Overlay 分区所剩无几，运行期稍有并发上传下载就可能触发 Linux OOM Killer 杀掉核心进程，导致全家突然断网。这类设备更适合仅保留基础路由与拨号功能，把代理交给性能充裕的终端设备或旁路主机；
- <strong>128MB–256MB 闪存 / 256MB–512MB 内存的中端 ARM 硬路由</strong>：安装精简版单核心方案（例如匹配 24.10 fw4 的 [Nikki](/clients/nikki/) 或 [HomeProxy](/clients/homeproxy/)）通常更从容，但仍需关闭无谓的超大规则集自动堆叠、限制日志大小并定期清理旧内核缓存；
- <strong>GB 级存储 / 1GB 及以上内存的 x86 小主机或高性能 ARM 软路由</strong>：资源余量充足，四款方案都可以顺畅运行，此时选型重心可以完全回归到你的固件版本（是否 24.10+）、规则生态偏好（Clash YAML 还是 sing-box JSON）以及长期维护习惯。

同时要警惕一个常被忽视的细节：<strong>无论硬件多强，都不要把代理日志长期开到 Debug 级别并写入闪存目录</strong>，高频小文件写入既会快速磨损闪存寿命，也可能在数周后塞满根分区，导致 LuCI 后台无法保存任何修改。

## 四款插件的规则生态与日常维护取舍

在硬件与防火墙都兼容的前提下，四款插件的日常维护体感差异显著：

- [OpenClash](/clients/openclash/) 的强项是生态历史悠久、覆盖面广、面板内建选项极细，支持丰富的覆写、策略组管理与规则集调度；代价是配置菜单庞杂，初次排查 DNS（Fake-IP 与 Redir-Host）、内核更新与防火墙钩子时需要更仔细核对开关之间的联动关系；
- [PassWall2](/clients/passwall2/) 的优势在于多协议节点与自定义分流规则编排灵活，适合习惯把特定域名、IP 段或局域网终端精准指向不同协议后端的进阶玩家；但同时维护多个辅助核心时，升级顺序与依赖匹配需要额外留意；
- [Nikki](/clients/nikki/) 把 Mihomo 带回了更贴近 OpenWrt 原生 nftables 与现代 LuCI 架构的设计轨道，界面克制清晰、依赖相对干净，适合已经升级到 OpenWrt 24.10 及以上的用户作为精简现代的 Mihomo 网关方案；
- [HomeProxy](/clients/homeproxy/) 则走统一原生路线，围绕 sing-box 单一核心组织代理与 DNS 分流逻辑，减少了多核心混编带来的维护心智负担，对于希望长期稳定使用原生 sing-box 配置体系的家庭网络格外契合。

无论选用哪一款，都要坚守一条安全原则：<strong>只从官方可信仓库与服务商官方订阅入口获取配置</strong>，不要把自己的订阅链接交给不明第三方在线转换站代为生成软路由配置；如果使用 Mihomo 或 sing-box 生态的定时更新，将频率控制在合理范围（例如每日一次），避免高频请求触发服务商频控。

## 上线前后的无痛恢复预案：改坏配置也不怕全家断网

给主路由部署代理，最忌讳的是“一边连着家里唯一的 Wi-Fi，一边在线盲改防火墙和 DNS，结果保存重启后全家瞬间断网、连后台都打不开”。在每次大改配置或升级插件前，建议养成 <strong>十分钟无痛恢复流程</strong>：

1. <strong>先备份原始配置与固件快照</strong>：在 LuCI 系统备份菜单导出一份干净的 `backup-*.tar.gz` 存档到本地电脑（包含网络、DHCP、防火墙等基础配置），升级大版本插件前尤其重要；
2. <strong>保留物理直连与 SSH 退路</strong>：修改前确认手边有网线与路由器 LAN 口直连能力，并牢记管理 IP 与 SSH 登录凭证；若启用旁路由模式，先用 <strong>单台测试设备</strong> 手动指定网关和 DNS 验证稳定后，再调整主路由 DHCP 下发范围；
3. <strong>先关开机自启做验证</strong>：新装或重构规则后，先关闭插件的“开机自启”，手动启动测试国内外分流、IPv6 行为、DNS 解析以及断线重连表现；确认连续运行正常后再开启自启，这样即便意外配置错误，断电重启路由器也能直接回到干净直连网络；
4. <strong>学会安全回滚与卸载清理</strong>：如果出现配置后失联且无法恢复，可通过 OpenWrt 官方 Failsafe 安全模式进入系统重置或恢复备份；切换插件前务必先停用并彻底清理旧插件残留的开机项、DNS 重定向与防火墙引用，避免幽灵规则长期拖垮路由器。

把硬件边界、防火墙代际和恢复退路都提前安排妥当，OpenWrt 软路由才会真正成为省心可控的家庭网络基础设施，而不是每逢周末都要加班抢修的故障源。
