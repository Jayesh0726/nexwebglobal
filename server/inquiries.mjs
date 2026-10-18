import { appendFile, mkdir } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const defaultDirectory = fileURLToPath(new URL('../.data/', import.meta.url))
const MAX_BODY_BYTES = 16 * 1024
const projectTypes = new Set(['website', 'web-app', 'mobile-app', 'saas', 'ui-ux', 'ai-automation', 'cloud-devops', 'ecommerce', 'other'])
const budgets = new Set(['', 'under-1l', '1l-3l', '3l-5l', '5l-plus', 'discuss'])

class RequestError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function sendJson(res, status, payload, headers = {}) {
  if (res.destroyed || res.writableEnded) return
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  })
  res.end(JSON.stringify(payload))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    const cleanup = () => {
      req.off('data', onData)
      req.off('end', onEnd)
      req.off('error', onError)
      req.off('aborted', onAborted)
    }
    const onError = () => {
      cleanup()
      reject(new RequestError(400, 'The request could not be read. Please try again.'))
    }
    const onAborted = () => {
      cleanup()
      reject(new RequestError(400, 'The request was interrupted. Please try again.'))
    }
    const onData = (chunk) => {
      size += Buffer.byteLength(chunk)
      if (size > MAX_BODY_BYTES) {
        cleanup()
        req.resume()
        reject(new RequestError(413, 'Your inquiry is too large. Please shorten the project description.'))
        return
      }
      chunks.push(chunk)
    }
    const onEnd = () => {
      cleanup()
      try {
        const value = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
          throw new Error('Expected an object')
        }
        resolve(value)
      } catch {
        reject(new RequestError(400, 'Please submit a valid inquiry.'))
      }
    }
    req.on('data', onData)
    req.once('end', onEnd)
    req.once('error', onError)
    req.once('aborted', onAborted)
  })
}

function validate(body) {
  const errors = {}
  const stringField = (key, optional = false) => {
    if (optional && (body[key] === undefined || body[key] === null)) return ''
    if (typeof body[key] !== 'string') {
      errors[key] = 'Please enter a valid value.'
      return ''
    }
    return body[key].trim()
  }
  const inquiry = {
    name: stringField('name'),
    email: stringField('email'),
    company: stringField('company', true),
    projectType: stringField('projectType'),
    budget: stringField('budget', true),
    message: stringField('message'),
    consent: body.consent === true,
  }
  if (!inquiry.name || inquiry.name.length > 120) errors.name = 'Enter your name using 1–120 characters.'
  if (inquiry.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (inquiry.company.length > 160) errors.company = 'Keep the company name under 160 characters.'
  if (!projectTypes.has(inquiry.projectType)) errors.projectType = 'Choose a project type.'
  if (!budgets.has(inquiry.budget)) errors.budget = 'Choose a listed budget range.'
  if (inquiry.message.length < 20 || inquiry.message.length > 5000) {
    errors.message = 'Tell us a little more, using 20–5,000 characters.'
  }
  if (!inquiry.consent) errors.consent = 'Please agree before submitting your inquiry.'
  return { inquiry, errors }
}

/** Built-in Node/Vite request handler. Storage is private; no inbox read endpoint is exposed. */
export function createInquiryHandler({
  directory = process.env.INQUIRIES_DIR || defaultDirectory,
  limit = 12,
  windowMs = 15 * 60 * 1000,
  now = Date.now,
} = {}) {
  const attempts = new Map()
  const targetDirectory = path.resolve(directory)

  return async function inquiryHandler(req, res) {
    if (req.method !== 'POST') {
      req.resume()
      sendJson(res, 405, { ok: false, message: 'Use POST to submit an inquiry.' }, { Allow: 'POST' })
      return
    }

    const timestamp = now()
    const ip = req.socket?.remoteAddress || 'unknown'
    for (const [key, value] of attempts) {
      if (timestamp >= value.resetAt) attempts.delete(key)
    }
    let attempt = attempts.get(ip)
    if (!attempt) {
      attempt = { count: 0, resetAt: timestamp + windowMs }
      attempts.set(ip, attempt)
    }
    if (attempt.count >= limit) {
      req.resume()
      sendJson(res, 429, { ok: false, message: 'Too many attempts. Please try again in a few minutes.' }, {
        'Retry-After': String(Math.max(1, Math.ceil((attempt.resetAt - timestamp) / 1000))),
      })
      return
    }
    attempt.count += 1

    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
      req.resume()
      sendJson(res, 415, { ok: false, message: 'Submit your inquiry as JSON.' })
      return
    }
    if (Number(req.headers['content-length'] || 0) > MAX_BODY_BYTES) {
      req.resume()
      sendJson(res, 413, { ok: false, message: 'Your inquiry is too large. Please shorten the project description.' })
      return
    }

    try {
      const body = await readBody(req)
      if (body.website !== undefined && (typeof body.website !== 'string' || body.website.trim())) {
        sendJson(res, 400, { ok: false, message: 'This inquiry could not be accepted.' })
        return
      }
      const { inquiry, errors } = validate(body)
      if (Object.keys(errors).length) {
        sendJson(res, 422, { ok: false, message: 'Please check the highlighted fields.', errors })
        return
      }

      const record = { id: randomUUID(), createdAt: new Date(timestamp).toISOString(), ...inquiry }
      await mkdir(targetDirectory, { recursive: true, mode: 0o700 })
      await appendFile(path.join(targetDirectory, 'inquiries.jsonl'), `${JSON.stringify(record)}\n`, {
        encoding: 'utf8',
        mode: 0o600,
      })
      sendJson(res, 201, { ok: true, id: record.id, createdAt: record.createdAt, message: 'Your brief is saved in the local demo inbox.' })
    } catch (error) {
      if (error instanceof RequestError) {
        sendJson(res, error.status, { ok: false, message: error.message })
        return
      }
      console.error('[inquiries] Unable to save an inquiry:', error.code || error.name)
      sendJson(res, 503, { ok: false, message: 'The project inbox is temporarily unavailable. Your inquiry was not saved; please try again.' })
    }
  }
}

export const handleInquiry = createInquiryHandler()
