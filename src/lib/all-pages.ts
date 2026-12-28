import { CANONICAL_PAGES, type PageManifestEntry } from './site';
import { getClientPageManifestEntries } from './clients-pages';
import { getArticlePageManifestEntries } from './articles-registry';
import { EXTRA_ENTRY_PAGES } from './extra-pages';
import { getBrandDossierManifestEntries } from './brands-registry';

export function getAllCanonicalPages(): PageManifestEntry[] {
  return [
    ...CANONICAL_PAGES,
    ...getClientPageManifestEntries(),
    ...EXTRA_ENTRY_PAGES,
    ...getArticlePageManifestEntries(),
    ...getBrandDossierManifestEntries(),
  ];
}
