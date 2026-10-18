import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { once } from 'node:events'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createInquiryHandler } from './inquiries.mjs'

const sample = {
  name: '  Alex Example  ',
  email: 'alex@example.test',
  company: 'Example Company',
  projectType: 'web-app',
  budget: 'discuss',
  message: 'We would like a new workspace for managing our internal project briefs.',
  consent: true,
  website: '',
}

async function inbox(t, options = {}) {
  const temporaryRoot = await mkdtemp(path.join(os.tmpdir(), 'nexwebglobal-inquiries-test-'))
  const previousDirectory = process.env.INQUIRIES_DIR
  process.env.INQUIRIES_DIR = temporaryRoot
  const handler = createInquiryHandler(options)
  if (previousDirectory === undefined) delete process.env.INQUIRIES_DIR
  else process.env.INQUIRIES_DIR = previousDirectory
  const server = http.createServer((req, res) => { void handler(req, res) })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
    assert.equal(path.dirname(temporaryRoot), path.resolve(os.tmpdir()))
    assert.ok(path.basename(temporaryRoot).startsWith('nexwebglobal-inquiries-test-'))
    await rm(temporaryRoot, { recursive: true, force: true })
  })
  return {
    directory: temporaryRoot,
    url: `http://127.0.0.1:${server.address().port}/api/inquiries`,
    post: (body, requestOptions = {}) => fetch(`http://127.0.0.1:${server.address().port}/api/inquiries`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), ...requestOptions,
    }),
  }
}

test('saves a normalized inquiry before returning its reference', async (t) => {
  const box = await inbox(t)
  const response = await box.post(sample)
  assert.equal(response.status, 201)
  const result = await response.json()
  assert.equal(result.ok, true)
  assert.match(result.id, /^[0-9a-f-]{36}$/)
  const records = (await readFile(path.join(box.directory, 'inquiries.jsonl'), 'utf8')).trim().split('\n').map(JSON.parse)
  assert.equal(records.length, 1)
  assert.equal(records[0].id, result.id)
  assert.equal(records[0].createdAt, result.createdAt)
  assert.equal(records[0].name, 'Alex Example')
  assert.equal(records[0].consent, true)
  assert.equal('website' in records[0], false)
})

test('invalid fields and false consent do not create an inbox record', async (t) => {
  const box = await inbox(t)
  const response = await box.post({ ...sample, email: 'bad-address', message: 'short', projectType: 'unknown', consent: 'true' })
  assert.equal(response.status, 422)
  const result = await response.json()
  assert.deepEqual(Object.keys(result.errors).sort(), ['consent', 'email', 'message', 'projectType'])
  assert.deepEqual(await readdir(box.directory), [])
})

test('honeypot and malformed JSON are rejected without writing', async (t) => {
  const box = await inbox(t)
  const bot = await box.post({ ...sample, website: 'spam.example' })
  assert.equal(bot.status, 400)
  const malformed = await box.post(null, { body: '{"name":' })
  assert.equal(malformed.status, 400)
  const array = await box.post([sample])
  assert.equal(array.status, 400)
  assert.deepEqual(await readdir(box.directory), [])
})

test('request size, method, and content type are enforced', async (t) => {
  const box = await inbox(t)
  assert.equal((await box.post({ ...sample, message: 'x'.repeat(20_000) })).status, 413)
  assert.equal((await box.post(sample, { headers: { 'Content-Type': 'text/plain' } })).status, 415)
  const get = await fetch(box.url)
  assert.equal(get.status, 405)
  assert.equal(get.headers.get('allow'), 'POST')
  assert.deepEqual(await readdir(box.directory), [])
})

test('too many attempts return a retry time and only accepted requests persist', async (t) => {
  const box = await inbox(t, { limit: 2, windowMs: 100_000 })
  assert.equal((await box.post(sample)).status, 201)
  assert.equal((await box.post(sample)).status, 201)
  const limited = await box.post(sample)
  assert.equal(limited.status, 429)
  assert.ok(Number(limited.headers.get('retry-after')) > 0)
  const records = (await readFile(path.join(box.directory, 'inquiries.jsonl'), 'utf8')).trim().split('\n')
  assert.equal(records.length, 2)
})

test('storage failures never report success', async (t) => {
  const box = await inbox(t)
  // A file at the required directory location guarantees mkdir fails, independent of OS permissions.
  const blockedDirectory = path.join(box.directory, 'blocked-directory')
  await writeFile(blockedDirectory, 'This is deliberately a file.')
  const handler = createInquiryHandler({ directory: blockedDirectory })
  const failingServer = http.createServer((req, res) => { void handler(req, res) })
  failingServer.listen(0, '127.0.0.1')
  await once(failingServer, 'listening')
  t.after(async () => {
    failingServer.closeAllConnections()
    await new Promise((resolve) => failingServer.close(resolve))
  })
  const response = await fetch(`http://127.0.0.1:${failingServer.address().port}/api/inquiries`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sample),
  })
  assert.equal(response.status, 503)
  assert.equal((await response.json()).ok, false)
  assert.equal(await readFile(blockedDirectory, 'utf8'), 'This is deliberately a file.')
})
