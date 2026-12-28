import clientsMatrix from '../data/public/clients-matrix.json';
import { SITE, type PageManifestEntry } from './site';

export interface ClientEntityRecord {
  clientId: string;
  name: string;
  aliases: string[];
  platforms: string[];
  platformRaw: string;
  kernels: string[];
  officialUrl: string;
  officialChannel: string;
  subscriptionFormats: string;
  officialDeclaration: string;
  siteVerificationStatus: string;
  evidenceDate: string;
  notes: string;
}

export const ALL_CLIENT_ENTITIES: ClientEntityRecord[] = clientsMatrix.clients;

export function getClientPageManifestEntries(): PageManifestEntry[] {
  return ALL_CLIENT_ENTITIES.map((c, idx) => ({
    pageId: `PG-CL-${String(idx + 1).padStart(2, '0')}`,
    siteId: SITE.id,
    path: `/clients/${c.clientId}/`,
    canonicalURL: `${SITE.url}/clients/${c.clientId}/`,
    parentId: 'PG-022',
    topicId: null,
    isHomeTopic: false,
    title: `${c.name} 官方入口、支持平台、代理内核与订阅兼容说明 — 机场脉搏`,
    description: `${c.name}（${c.platforms.join('/')}）官方发布渠道、适用内核（${c.kernels.join('/')}）、订阅格式兼容边界、排查步骤与未实测透明声明。`,
    intentId: `INT-CLIENT-${c.clientId.toUpperCase()}`,
    primaryKeyword: `${c.name} 客户端`,
    secondaryQueries: [
      `${c.name} 下载`,
      `${c.name} 订阅配置`,
      `${c.name} 兼容`,
      ...c.aliases.map((a) => `${a} 客户端`),
    ],
    entityIds: ['CLIENT-MATRIX', `CLIENT-${c.clientId.toUpperCase()}`],
    contentType: 'knowledge',
    depthLevel: 'A',
    priority: 'P1',
    evidenceIds: ['EV-CLIENT-KB-V41'],
    requiredSections: [
      '官方渠道与验证边界',
      '支持平台与内核规格',
      '订阅导入与安全配置步骤',
      '常见故障与回退方案',
      '常见问答（FAQ）',
    ],
    originalContribution: `将 ${c.name} 从聚合列表拆分为独立实体规范页，严格区分官方项目声明与本站未实测状态，仅提供核验过的官方入口。`,
    relatedPages: [
      '/knowledge/client-compatibility/',
      '/guides/',
      '/troubleshoot/subscription/',
      '/knowledge/network/',
      '/tools/diagnosis/',
    ],
    answerIds: [`ANS-CL-${c.clientId.toUpperCase()}`],
    reviewVersion: '2.1.0',
    publicAllowed: true,
    indexAllowed: true,
    searchAllowed: true,
    sitemapAllowed: true,
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
  }));
}
