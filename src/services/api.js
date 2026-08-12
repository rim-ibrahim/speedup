// ──────────────────────────────────────────────────────────────────────────
// THE SEAM.
// Every page/component talks to the data layer through THIS module only.
// Today it reads/writes mock data in localStorage. To go full-stack, set
// VITE_API_BASE_URL in .env and replace each function body with a `fetch`
// call to your Express API — no component needs to change.
// ──────────────────────────────────────────────────────────────────────────

import { initialProducts } from '../data/products.js'

const API_BASE = import.meta.env.VITE_API_BASE_URL || ''
const STORAGE_KEY = 'speedup.products'
const VERSION_KEY = 'speedup.products.version'
// Bump this whenever `initialProducts` changes so existing visitors re-seed
// instead of keeping a stale catalogue in localStorage. (Note: re-seeding
// replaces any admin-added/edited products — expected while there's no backend.)
const SEED_VERSION = '2026-05-30.9'

function seed() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts))
  localStorage.setItem(VERSION_KEY, SEED_VERSION)
  return [...initialProducts]
}

// Simulate network latency so loading states feel real.
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const version = localStorage.getItem(VERSION_KEY)
    if (raw && version === SEED_VERSION) return JSON.parse(raw)
  } catch {
    /* ignore corrupt store */
  }
  return seed()
}

function writeStore(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  return products
}

function genId(category) {
  const prefix = category === 'perfume' ? 'p' : 'l'
  return `${prefix}-${Date.now().toString().slice(-6)}`
}

// ── Public API ─────────────────────────────────────────────────────────────

export async function getProducts({ category, search } = {}) {
  // FULL-STACK: return fetch(`${API_BASE}/api/products?...`).then(r => r.json())
  await delay()
  let products = readStore()
  if (category && category !== 'all') {
    products = products.filter((p) => p.category === category)
  }
  if (search) {
    const q = search.toLowerCase()
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.materials || '').toLowerCase().includes(q),
    )
  }
  return products
}

export async function getProductById(id) {
  // FULL-STACK: fetch(`${API_BASE}/api/products/${id}`)
  await delay()
  return readStore().find((p) => p.id === id) || null
}

export async function getProductByNfcId(nfcId) {
  // FULL-STACK: fetch(`${API_BASE}/api/nfc/${nfcId}`)
  await delay()
  return readStore().find((p) => p.nfcId === nfcId) || null
}

export async function createProduct(data) {
  // FULL-STACK: POST `${API_BASE}/api/products` (admin, JWT-protected)
  await delay()
  const products = readStore()
  const product = {
    ...data,
    id: data.id || genId(data.category),
    authenticity: data.authenticity || { verified: true, status: 'Authentic' },
    images: data.images?.length ? data.images : [],
  }
  writeStore([product, ...products])
  return product
}

export async function updateProduct(id, data) {
  // FULL-STACK: PUT `${API_BASE}/api/products/${id}`
  await delay()
  const products = readStore()
  const next = products.map((p) => (p.id === id ? { ...p, ...data, id } : p))
  writeStore(next)
  return next.find((p) => p.id === id)
}

export async function deleteProduct(id) {
  // FULL-STACK: DELETE `${API_BASE}/api/products/${id}`
  await delay()
  writeStore(readStore().filter((p) => p.id !== id))
  return { id }
}

// Build the public passport URL that gets written to a physical NFC tag.
export function nfcPassportUrl(nfcId) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  return `${origin}/nfc/${nfcId}`
}

// Mock order submission. FULL-STACK: POST `${API_BASE}/api/orders`.
export async function placeOrder(payload) {
  await delay(500)
  return {
    orderId: `ORD-${Date.now().toString().slice(-8)}`,
    status: 'confirmed',
    ...payload,
  }
}

export { API_BASE }
