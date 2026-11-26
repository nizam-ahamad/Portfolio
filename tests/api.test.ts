import { expect, test } from 'bun:test'
import app from '../src/worker/index'

test('the removed contact endpoint is gone and unknown API routes return JSON', async () => {
  for (const route of ['/api/contact', '/api/missing']) {
    const response = await app.request(`https://example.test${route}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    })
    expect(response.status).toBe(404)
    expect((await response.json()).error).toBeString()
  }
})

test('health check responds and oversized requests never fall through to HTML', async () => {
  const health = await app.request('https://example.test/api/health')
  expect(health.status).toBe(200)
  expect(await health.json()).toEqual({ ok: true })

  const oversized = await app.request('https://example.test/api/health', {
    method: 'POST',
    body: 'x'.repeat(20_000),
  })
  expect(oversized.status).toBe(413)
})
