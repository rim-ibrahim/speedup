import { useEffect, useState } from 'react'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  nfcPassportUrl,
} from '../services/api.js'
import { CATEGORIES } from '../data/products.js'
import { formatPrice } from '../utils/format.js'
import { Plus, Pencil, Trash2, Copy, Check, X, ScanLine } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Loader from '../components/ui/Loader.jsx'
import ProductImage from '../components/product/ProductImage.jsx'

const EMPTY = {
  name: '',
  category: 'perfume',
  price: '',
  description: '',
  images: '',
  stock: '',
  nfcId: '',
  serialNumber: '',
  materials: '',
  ingredientsNoteTitle: '',
  ingredientsNote: '',
  productionDate: '',
  story: '',
  careInstructions: '',
  buyUrl: '#',
}

export default function Admin() {
  const [products, setProducts] = useState(null)
  const [editing, setEditing] = useState(null) // product id or 'new'
  const [form, setForm] = useState(EMPTY)
  const [copiedId, setCopiedId] = useState(null)

  async function refresh() {
    setProducts(await getProducts())
  }
  useEffect(() => {
    refresh()
  }, [])

  function openNew() {
    setForm(EMPTY)
    setEditing('new')
  }

  function openEdit(p) {
    setForm({
      ...p,
      images: (p.images || []).join('\n'),
      price: String(p.price ?? ''),
      stock: String(p.stock ?? ''),
    })
    setEditing(p.id)
  }

  function close() {
    setEditing(null)
    setForm(EMPTY)
  }

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    const payload = {
      ...form,
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
      images: form.images.split('\n').map((s) => s.trim()).filter(Boolean),
    }
    if (editing === 'new') await createProduct(payload)
    else await updateProduct(editing, payload)
    close()
    refresh()
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this product? This cannot be undone.')) return
    await deleteProduct(id)
    refresh()
  }

  async function copyLink(nfcId) {
    try {
      await navigator.clipboard.writeText(nfcPassportUrl(nfcId))
      setCopiedId(nfcId)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-sans text-xs uppercase tracking-luxe text-gold-dark">Speed up</span>
            <h1 className="font-display text-4xl text-noir">Admin Dashboard</h1>
            <p className="mt-1 font-sans text-sm text-noir/50">
              Manage products and generate NFC passport links.
            </p>
          </div>
          <Button as="button" onClick={openNew}>
            <Plus size={16} /> Add product
          </Button>
        </div>

        {!products ? (
          <Loader />
        ) : (
          <div className="mt-10 overflow-x-auto border border-noir/10 bg-white">
            <table className="w-full min-w-[760px] text-left font-sans text-sm">
              <thead>
                <tr className="border-b border-noir/10 text-[11px] uppercase tracking-luxe text-noir/40">
                  <th className="p-4">Product</th>
                  <th className="p-4">Collection</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">NFC Passport Link</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir/10">
                {products.map((p) => (
                  <tr key={p.id} className="text-noir/80">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <ProductImage src={p.images?.[0]} alt={p.name} compact className="h-12 w-10 shrink-0 object-cover" />
                        <div>
                          <div className="font-medium text-noir">{p.name}</div>
                          <div className="text-xs text-noir/40">{p.serialNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">{CATEGORIES[p.category]?.label}</td>
                    <td className="p-4">{formatPrice(p.price)}</td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4">
                      <button
                        onClick={() => copyLink(p.nfcId)}
                        className="flex items-center gap-2 text-gold-dark hover:underline"
                        title="Copy NFC passport URL"
                      >
                        <ScanLine size={14} />
                        <span className="max-w-[180px] truncate font-mono text-xs">/nfc/{p.nfcId}</span>
                        {copiedId === p.nfcId ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEdit(p)} className="p-2 text-noir/50 hover:text-gold-dark" aria-label="Edit">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-noir/50 hover:text-red-600" aria-label="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-noir/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="my-8 w-full max-w-2xl border border-noir/10 bg-white p-7"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-noir">
                {editing === 'new' ? 'Add product' : 'Edit product'}
              </h2>
              <button type="button" onClick={close} className="text-noir/40 hover:text-noir" aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <FormField label="Name" name="name" value={form.name} onChange={update} required col={2} />
              <div className="col-span-1">
                <Label>Collection</Label>
                <select
                  name="category"
                  value={form.category}
                  onChange={update}
                  className="mt-1.5 w-full border border-noir/15 bg-white px-3 py-2.5 font-sans text-sm text-noir focus:border-gold focus:outline-none"
                >
                  {Object.values(CATEGORIES).map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <FormField label="Price (USD)" name="price" type="number" value={form.price} onChange={update} col={1} />
              <FormField label="Stock" name="stock" type="number" value={form.stock} onChange={update} col={1} />
              <FormField label="Serial number" name="serialNumber" value={form.serialNumber} onChange={update} col={1} />
              <FormField label="NFC Tag ID" name="nfcId" value={form.nfcId} onChange={update} required col={1} placeholder="NFC-XX-0000" />
              <FormField label="Production date" name="productionDate" type="date" value={form.productionDate} onChange={update} col={1} />
              <FormField label="Description" name="description" value={form.description} onChange={update} textarea col={2} />
              <FormField label="Materials / Ingredients (short list)" name="materials" value={form.materials} onChange={update} col={2} />
              <FormField label="Ingredients note title (optional)" name="ingredientsNoteTitle" value={form.ingredientsNoteTitle} onChange={update} col={2} />
              <FormField label="Ingredients note (optional)" name="ingredientsNote" value={form.ingredientsNote} onChange={update} textarea col={2} />
              <FormField label="Story" name="story" value={form.story} onChange={update} textarea col={2} />
              <FormField label="Care instructions" name="careInstructions" value={form.careInstructions} onChange={update} textarea col={2} />
              <FormField label="Image URLs (one per line)" name="images" value={form.images} onChange={update} textarea col={2} />
            </div>

            {form.nfcId && (
              <p className="mt-4 font-sans text-xs text-noir/50">
                NFC passport URL:{' '}
                <span className="font-mono text-gold-dark">{nfcPassportUrl(form.nfcId)}</span>
              </p>
            )}

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={close} className="px-6 py-3 font-sans text-xs uppercase tracking-luxe text-noir/50 hover:text-noir">
                Cancel
              </button>
              <Button as="button" type="submit">Save product</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function Label({ children }) {
  return (
    <label className="block font-sans text-[11px] uppercase tracking-luxe text-noir/45">
      {children}
    </label>
  )
}

function FormField({ label, textarea, col = 1, ...props }) {
  return (
    <div className={col === 2 ? 'col-span-2' : 'col-span-1'}>
      <Label>{label}</Label>
      {textarea ? (
        <textarea
          rows={3}
          {...props}
          className="mt-1.5 w-full resize-y border border-noir/15 bg-white px-3 py-2.5 font-sans text-sm text-noir focus:border-gold focus:outline-none"
        />
      ) : (
        <input
          {...props}
          className="mt-1.5 w-full border border-noir/15 bg-white px-3 py-2.5 font-sans text-sm text-noir focus:border-gold focus:outline-none"
        />
      )}
    </div>
  )
}
