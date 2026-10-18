import http from 'node:http'
import { createReadStream } from 'node:fs'
import { realpath, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleInquiry } from './inquiries.mjs'

const distDirectory = fileURLToPath(new URL('../dist/', import.meta.url))
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4173)
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json',
}

function respond(res, status, message, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff', ...headers })
  res.end(message)
}

function insideDist(target) {
  const relative = path.relative(distDirectory, target)
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative))
}

async function findFile(target) {
  try {
    const resolved = await realpath(target)
    if (!insideDist(resolved)) return null
    const info = await stat(resolved)
    return info.isFile() ? { resolved, info } : null
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null
    throw error
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${host}`)
    if (url.pathname === '/api/inquiries') {
      await handleInquiry(req, res)
      return
    }
    if (url.pathname.startsWith('/api/')) {
      respond(res, 404, 'API endpoint not found.')
      return
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      respond(res, 405, 'Method not allowed.', { Allow: 'GET, HEAD' })
      return
    }

    let pathname
    try {
      pathname = decodeURIComponent(url.pathname)
    } catch {
      respond(res, 400, 'Invalid path.')
      return
    }
    // Backslashes and drive/stream syntax are unsafe on Windows as well as encoded traversal.
    if (pathname.includes('\0') || pathname.includes('\\') || pathname.includes(':') || pathname.split('/').some((segment) => segment.startsWith('.'))) {
      respond(res, 403, 'This path is not available.')
      return
    }
    const requested = path.resolve(distDirectory, `.${pathname}`)
    if (!insideDist(requested)) {
      respond(res, 403, 'This path is not available.')
      return
    }

    let file = await findFile(requested)
    let status = 200
    if (!file && !path.extname(pathname)) file = await findFile(path.join(requested, 'index.html'))
    if (!file && !path.extname(pathname)) {
      status = 404
      file = await findFile(path.join(distDirectory, '404.html')) || await findFile(path.join(distDirectory, 'index.html'))
    }
    if (!file) {
      respond(res, 404, 'File not found. Build the website before starting the server.')
      return
    }

    const extension = path.extname(file.resolved).toLowerCase()
    res.writeHead(status, {
      'Content-Type': mimeTypes[extension] || 'application/octet-stream',
      'Content-Length': file.info.size,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const stream = createReadStream(file.resolved)
    stream.on('error', () => res.destroy())
    stream.pipe(res)
  } catch (error) {
    console.error('[server] Request failed:', error.code || error.name)
    if (!res.headersSent) respond(res, 500, 'The request could not be completed.')
    else res.destroy()
  }
})

server.requestTimeout = 30_000
server.headersTimeout = 15_000
server.listen(port, host, () => {
  console.log(`Nexwebglobal is available at http://${host}:${port}`)
})

function stop() {
  server.close(() => process.exit(0))
}
process.on('SIGINT', stop)
process.on('SIGTERM', stop)
