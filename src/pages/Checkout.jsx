import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { placeOrder } from '../services/api.js'
import { formatPrice } from '../utils/format.js'
import Button from '../components/ui/Button.jsx'

const FIELDS = [
  { name: 'fullName', label: 'Full name', type: 'text', col: 2 },
  { name: 'email', label: 'Email', type: 'email', col: 2 },
  { name: 'address', label: 'Address', type: 'text', col: 2 },
  { name: 'city', label: 'City', type: 'text', col: 2 },
  { name: 'card', label: 'Card number', type: 'text', col: 2 },
  { name: 'expiry', label: 'Expiry (MM/YY)', type: 'text', col: 1 },
  { name: 'cvc', label: 'CVC', type: 'text', col: 1 },
]

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: user?.name || '', email: user?.email || '' })
  const [order, setOrder] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (!items.length && !order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-cream text-center">
        <p className="font-display text-2xl text-noir">Your cart is empty.</p>
        <Link to="/products" className="mt-4 font-sans text-xs uppercase tracking-luxe text-gold-dark">
          Browse collections →
        </Link>
      </div>
    )
  }

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    const result = await placeOrder({
      customer: form,
      items,
      total: subtotal,
    })
    clearCart()
    setOrder(result)
    setSubmitting(false)
  }

  if (order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-cream px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md border border-noir/10 bg-white p-10 text-center"
        >
          <CheckCircle2 className="mx-auto text-gold" size={48} />
          <h1 className="mt-5 font-display text-3xl text-noir">Order confirmed</h1>
          <p className="mt-3 font-sans text-sm text-noir/60">
            Thank you, {form.fullName?.split(' ')[0] || 'client'}. Your order reference is{' '}
            <span className="font-mono text-gold-dark">{order.orderId}</span>. A confirmation has
            been sent to {form.email}.
          </p>
          <Button to="/products" className="mt-8 w-full">
            Continue shopping
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <h1 className="font-display text-4xl text-noir">Checkout</h1>
        <span className="mt-2 block h-px w-16 bg-gold/60" />

        <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <div>
            <h2 className="font-sans text-xs uppercase tracking-luxe text-noir/50">
              Shipping & Payment
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {FIELDS.map((f) => (
                <div key={f.name} className={f.col === 2 ? 'col-span-2' : 'col-span-1'}>
                  <label className="block font-sans text-[11px] uppercase tracking-luxe text-noir/45">
                    {f.label}
                  </label>
                  <input
                    name={f.name}
                    type={f.type}
                    required
                    value={form[f.name] || ''}
                    onChange={update}
                    className="mt-1.5 w-full border border-noir/15 bg-white px-3 py-2.5 font-sans text-sm text-noir focus:border-gold focus:outline-none"
                  />
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 font-sans text-xs text-noir/40">
              <Lock size={13} /> Demo checkout. No real payment is processed.
            </p>
          </div>

          {/* Summary */}
          <aside className="h-fit border border-noir/10 bg-white p-7">
            <h2 className="font-display text-2xl text-noir">Your Order</h2>
            <ul className="mt-5 space-y-3 font-sans text-sm text-noir/70">
              {items.map((i) => (
                <li key={i.id} className="flex justify-between gap-3">
                  <span className="truncate">
                    {i.name} <span className="text-noir/40">× {i.qty}</span>
                  </span>
                  <span>{formatPrice(i.price * i.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-between border-t border-noir/10 pt-4 font-display text-lg text-noir">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Button as="button" type="submit" disabled={submitting} className="mt-7 w-full">
              {submitting ? 'Processing…' : 'Place order'}
            </Button>
          </aside>
        </form>
      </div>
    </div>
  )
}
