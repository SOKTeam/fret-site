// Structured data (schema.org JSON-LD) so search engines can show Fret as a
// software result: free, self-hosted on Linux or Docker, download link.
// The description and the addresses are those of the language of the page.
import { localize, LOCALES } from '../i18n/config';
import { t } from '../i18n';
import { GITHUB } from './release.js';

export function softwareApplicationSchema(release, site, lang = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Fret',
    description: t(lang).meta.schemaDescription,
    inLanguage: LOCALES[lang],
    url: new URL(localize('/', lang), site).href,
    image: new URL('/og-image.png', site).href,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Linux, Docker',
    ...(release.version ? { softwareVersion: release.version } : {}),
    downloadUrl: new URL(localize('/download', lang), site).href,
    license: `${GITHUB}/blob/main/LICENSE`,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    sameAs: [GITHUB],
  };
}
