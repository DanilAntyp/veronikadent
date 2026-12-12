// Вставляє згенерований на сервері HTML у dist/index.html, щоб пошукові системи
// та AI-краулери бачили весь вміст сторінки без виконання JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = path.join(root, '.ssr')
const indexPath = path.join(root, 'dist', 'index.html')

const { render, structuredData, llmsTxt } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const appHtml = render()
// «<» екрануємо, щоб текст у JSON не міг закрити тег <script>
const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c')

const template = await readFile(indexPath, 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

if (!template.includes('</head>')) throw new Error('prerender: </head> not found in dist/index.html')

const html = template
  .replace('</head>', () => `  <script type="application/ld+json">${jsonLd}</script>\n  </head>`)
  .replace(marker, () => `<div id="root">${appHtml}</div>`)
await writeFile(indexPath, html)
await writeFile(path.join(root, 'dist', 'llms.txt'), llmsTxt())
await rm(ssrDir, { recursive: true, force: true })

console.log(`prerender: dist/index.html — ${Math.round(appHtml.length / 1024)} KB of HTML`)
