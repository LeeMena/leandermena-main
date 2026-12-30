// generate-route-meta.mjs
// ---------------------------------------------------------------
// Builds functions/route-meta.json: a route -> head-metadata map
// consumed by functions/_middleware.js to rewrite <head> tags at
// the edge, so non-JS crawlers and social scrapers (Facebook,
// LinkedIn, Slack, WhatsApp...) see per-route titles, descriptions,
// canonicals, and og:image - not the homepage defaults.
//
// Sources of truth (no duplication):
//   - Static pages: the <SEO .../> props already declared in each
//     src/pages/*.tsx component.
//   - Case studies: src/data/caseStudies.ts, composed exactly the
//     way CaseStudyDetail.tsx composes its SEO props.
//   - Coverage contract: every route in src/routes.ts must resolve
//     to an entry, or this script fails the build.
//
// Runs automatically via the npm `prebuild` hook. CI verifies the
// committed JSON is fresh (generate + git diff --exit-code).
// ---------------------------------------------------------------

import { readFileSync, readdirSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { tmpdir } from 'node:os'
import { buildSync } from 'esbuild'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pagesDir = join(root, 'src', 'pages')
const outFile = join(root, 'functions', 'route-meta.json')

// ---- 1. Extract <SEO .../> props from static page components ----

// JSX decodes HTML entities in string attributes (title="F&amp;B" renders "F&B"),
// so decode them here too; the middleware re-escapes text when it writes the head.
const ENTITIES = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', middot: '·', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' }
const decodeEntities = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)))
    return ENTITIES[e] ?? m
  })

const prop = (block, name) => {
  const m = block.match(new RegExp(`\\b${name}="([^"]*)"`))
  return m ? decodeEntities(m[1]) : undefined
}

const meta = {}

for (const file of readdirSync(pagesDir).sort()) {
  if (!file.endsWith('.tsx')) continue
  // CaseStudyDetail composes its meta from data at runtime; handled in step 2.
  if (file === 'CaseStudyDetail.tsx') continue

  const src = readFileSync(join(pagesDir, file), 'utf8')
  const seoBlock = src.match(/<SEO\b([\s\S]*?)\/>/)
  if (!seoBlock) {
    throw new Error(`route-meta: no <SEO/> block found in ${file}`)
  }
  const block = seoBlock[1]

  const title = prop(block, 'title')
  const description = prop(block, 'description')
  const path = prop(block, 'path')
  if (!title || !description || !path) {
    throw new Error(`route-meta: missing title/description/path in ${file}`)
  }

  const entry = { title, description }
  const image = prop(block, 'image')
  const imageAlt = prop(block, 'imageAlt')
  const type = prop(block, 'type')
  if (image) entry.image = image
  if (imageAlt) entry.imageAlt = imageAlt
  if (type && type !== 'website') entry.ogType = type
  if (/\bnoindex\b/.test(block)) entry.noindex = true

  // NotFound declares path="/404"; store it under a sentinel key used
  // by the middleware's unknown-route branch.
  meta[path === '/404' ? '__404__' : path] = entry
}

// ---- 2. Case-study detail routes from src/data/caseStudies.ts ----
// Compile the TS data module with esbuild and import it, then compose
// the meta exactly like CaseStudyDetail.tsx does.

const tmp = mkdtempSync(join(tmpdir(), 'route-meta-'))
try {
  const compiled = join(tmp, 'caseStudies.mjs')
  buildSync({
    entryPoints: [join(root, 'src', 'data', 'caseStudies.ts')],
    outfile: compiled,
    bundle: true,
    format: 'esm',
    platform: 'neutral',
  })
  const { caseStudies } = await import(pathToFileURL(compiled).href)
  for (const cs of caseStudies) {
    meta[`/case-studies/${cs.slug}`] = {
      title: `${cs.title} | Case Study | Leander Mena`,
      description: `${cs.challenge.slice(0, 155)}…`,
      ogType: 'article',
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

// ---- 2b. Crawler body text for every page ----
// Non-JS crawlers (Bing's SEO checks) only see the static shell, so pages
// without body text read as "thin content". Render each route with the real
// page components, keep the text and links from <main>, and drop everything
// else; the middleware puts it in #root and React replaces it on mount.

const DROP = /<(style|script|svg|button|form|iframe|video|select|textarea)\b[\s\S]*?<\/\1>/g
const KEEP = new Set(['h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'em', 'blockquote', 'dl', 'dt', 'dd'])

function toCrawlerHtml(html) {
  const start = html.indexOf('>', html.indexOf('<main id="main-content"')) + 1
  const main = html.slice(start, html.lastIndexOf('</main>')).replace(DROP, ' ')
  const h1 = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)
  const body = main
    .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/, ' ')
    .replace(/<(\/?)([a-z][a-z0-9]*)\b([^>]*)>/g, (_, close, tag, attrs) => {
      if (!KEEP.has(tag)) return ' '
      const href = tag === 'a' && !close ? attrs.match(/\bhref="[^"]*"/) : null
      return `<${close}${tag}${href ? ` ${href[0]}` : ''}>`
    })
    .replace(/\s+/g, ' ')
    .trim()
  const h1Text = h1 ? decodeEntities(h1[1].replace(/<br\b[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'")).replace(/\s+/g, ' ').trim() : undefined
  return { h1: h1Text, body }
}

const tmp2 = mkdtempSync(join(tmpdir(), 'route-body-'))
try {
  const out = join(tmp2, 'render.cjs')
  buildSync({
    entryPoints: [join(root, 'scripts', 'render-routes.tsx')],
    outfile: out,
    bundle: true,
    format: 'cjs',
    platform: 'node',
    jsx: 'automatic',
    alias: { '@': join(root, 'src') },
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'error',
  })
  const { render } = createRequire(import.meta.url)(out)
  for (const path of Object.keys(meta)) {
    if (path === '__404__') continue
    const { h1, body } = toCrawlerHtml(render(path))
    if (!h1 || body.length < 200) throw new Error(`route-meta: ${path} rendered without an <h1> or body text`)
    Object.assign(meta[path], { h1, body })
  }
} finally {
  rmSync(tmp2, { recursive: true, force: true })
}

// ---- 3. Coverage check against the route manifest ----

const routesSrc = readFileSync(join(root, 'src', 'routes.ts'), 'utf8')
const declared = [...routesSrc.matchAll(/'(\/[^']*)'/g)].map(m => m[1])
if (declared.length === 0) {
  throw new Error('route-meta: could not parse any routes from src/routes.ts')
}
const missing = declared.filter(r => !meta[r])
if (missing.length) {
  throw new Error(`route-meta: routes.ts entries without meta: ${missing.join(', ')}`)
}
if (!meta['__404__']) {
  throw new Error('route-meta: NotFound page did not produce the __404__ entry')
}

// ---- 4. Emit (sorted, stable output for clean diffs) ----

const sorted = Object.fromEntries(
  Object.entries(meta).sort(([a], [b]) => a.localeCompare(b))
)
writeFileSync(outFile, JSON.stringify(sorted, null, 2) + '\n')
console.log(`route-meta: wrote ${Object.keys(sorted).length} entries to functions/route-meta.json`)
