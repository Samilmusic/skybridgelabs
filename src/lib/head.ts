import { company } from './company'
import type { PageMeta } from '../data/meta'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const canonicalFor = (path: string) => company.url + (path === '/' ? '/' : path)

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${company.url}/#organization`,
  name: company.brand,
  legalName: company.legalName,
  url: company.url,
  logo: `${company.url}/logo-512.png`,
  email: company.email,
  foundingDate: company.establishedISO,
  identifier: { '@type': 'PropertyValue', propertyID: 'Wyoming Secretary of State filing ID', value: company.filingId },
  address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
  areaServed: 'Worldwide',
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: company.email, availableLanguage: ['English'] }],
  knowsAbout: ['Enterprise AI', 'Custom software development', 'AI agents', 'Business process automation', 'Cloud infrastructure', 'Managed IT services', 'Data analytics', 'Technology consulting'],
}

/** Static <head> markup for prerendered HTML */
export function renderHead(meta: PageMeta, path: string): string {
  const url = canonicalFor(path)
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex, nofollow" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    meta.path !== '/404' ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${company.brand}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${company.url}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Sky Bridge Labs — enterprise AI, software and managed technology" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${company.url}/og-image.png" />`,
    `<script type="application/ld+json">${JSON.stringify(organizationLd).replace(/</g, '\\u003c')}</script>`,
  ]
  if (path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: company.brand, url: company.url, publisher: { '@id': `${company.url}/#organization` } })}</script>`)
  }
  return tags.filter(Boolean).join('\n    ')
}

/** Client-side head sync after navigation */
export function applyHead(meta: PageMeta, path: string) {
  if (typeof document === 'undefined') return
  document.title = meta.title
  const set = (selector: string, attr: string, value: string) => {
    const el = document.head.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }
  const url = canonicalFor(path)
  set('meta[name="description"]', 'content', meta.description)
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:title"]', 'content', meta.title)
  set('meta[property="og:description"]', 'content', meta.description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[name="twitter:title"]', 'content', meta.title)
  set('meta[name="twitter:description"]', 'content', meta.description)
  set('meta[name="robots"]', 'content', meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
}
