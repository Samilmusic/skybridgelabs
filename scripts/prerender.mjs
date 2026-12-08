// Prerenders every public route to static HTML so each page ships with its own
// title, description, canonical URL, Open Graph tags and full content.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(process.cwd())
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const { render, pages, notFoundMeta, renderHead } = await import(pathToFileURL(ssrEntry).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const SITE = 'https://skybridgelab.com'

async function write(route, meta, outFile) {
  const appHtml = await render(route)
  const html = template.replace('<!--head-->', renderHead(meta, route)).replace('<div id="root"><!--app--></div>', `<div id="root" data-path="${route === '/__not-found__' ? '*' : route}">${appHtml}</div>`)
  const file = path.join(dist, outFile)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  console.log('prerendered', route.padEnd(36), '→', outFile)
}

for (const meta of pages) {
  // Cloudflare Pages serves /about.html at the clean URL /about (no trailing slash)
  const out = meta.path === '/' ? 'index.html' : `${meta.path.slice(1)}.html`
  await write(meta.path, meta, out)
}
await write('/__not-found__', notFoundMeta, '404.html')

const today = new Date().toISOString().slice(0, 10)
const urls = pages.filter((p) => !p.noindex).map((p) => `  <url>\n    <loc>${SITE}${p.path === '/' ? '/' : p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq ?? 'monthly'}</changefreq>\n    <priority>${(p.priority ?? 0.5).toFixed(1)}</priority>\n  </url>`)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`sitemap.xml written with ${urls.length} URLs`)
