import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? files(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat()
}
const htmlFiles = (await files(root)).filter(file => file.endsWith('.html'))
const errors = []
const titles = new Set()
let links = 0
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8')
  const relative = path.relative(root, file)
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  if (!title || titles.has(title)) errors.push(`${relative}: missing or duplicated page title`)
  titles.add(title)
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) errors.push(`${relative}: expected one h1`)
  if (!html.includes('<main') || !html.includes('data-prerendered="true"')) errors.push(`${relative}: missing pre-rendered content`)
  for (const match of html.matchAll(/(?:href|src)="([^"<>]+)"/g)) {
    const value = match[1]
    if (/^(?:https?:|data:|mailto:|tel:)/.test(value)) continue
    if (value.startsWith('#')) {
      if (!html.includes(`id="${value.slice(1)}"`)) errors.push(`${relative}: missing anchor ${value}`)
      continue
    }
    const clean = value.split(/[?#]/)[0]
    const target = clean.startsWith('/') ? path.join(root, clean) : path.resolve(path.dirname(file), clean)
    try {
      const info = await stat(target)
      if (info.isDirectory()) await stat(path.join(target, 'index.html'))
      links++
    } catch { errors.push(`${relative}: missing destination ${value}`) }
  }
}
if (errors.length) throw new Error(errors.join('\n'))
console.log(`Verified ${htmlFiles.length} rendered documents and ${links} internal links/assets. No broken destinations, duplicate titles, or missing page content.`)
