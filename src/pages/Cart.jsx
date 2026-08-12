import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import Button from '../components/ui/Button.jsx'
import ProductImage from '../components/product/ProductImage.jsx'

const SHIPPING = 0 // complimentary

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart()

  if (!items.length) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-cream px-6 text-center">
        <ShoppingBag className="text-noir/30" size={48} />
        <h1 className="mt-6 font-display text-3xl text-noir">Your cart is empty</h1>
        <p className="mt-2 font-sans text-sm text-noir/50">
          Discover fragrances and leather worth keeping for a lifetime.
        </p>
        <Button to="/products" className="mt-8">
          Explore collections <ArrowRight size={16} />
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <h1 className="font-display text-4xl text-noir">Shopping Bag</h1>
        <span className="mt-2 block h-px w-16 bg-gold/60" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Items */}
          <ul className="divide-y divide-noir/10 border-y border-noir/10">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 py-6">
                <Link to={`/product/${item.id}`} className="h-28 w-24 shrink-0 overflow-hidden bg-cream-dark">
                  <ProductImage src={item.image} alt={item.name} compact className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-4">
                    <Link to={`/product/${item.id}`} className="font-display text-lg text-noir hover:text-gold-dark">
                      {item.name}
                    </Link>
                    <span className="font-display text-lg text-noir">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                  <span className="mt-1 font-sans text-xs uppercase tracking-luxe text-noir/40">
                    {formatPrice(item.price)} each
                  </span>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center border border-noir/15">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2.5 py-2 text-noir/60 hover:text-noir" aria-label="Decrease">
                        <Minus size={14} />
                      </button>
                      <span className="w-9 text-center font-sans text-sm text-noir">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2.5 py-2 text-noir/60 hover:text-noir" aria-label="Increase">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-luxe text-noir/40 hover:text-red-600"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <aside className="h-fit border border-noir/10 bg-white p-7">
            <h2 className="font-display text-2xl text-noir">Order Summary</h2>
            <dl className="mt-6 space-y-3 font-sans text-sm">
              <div className="flex justify-between text-noir/70">
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-noir/70">
                <dt>Shipping</dt>
                <dd>{SHIPPING ? formatPrice(SHIPPING) : 'Complimentary'}</dd>
              </div>
              <div className="flex justify-between border-t border-noir/10 pt-3 font-display text-lg text-noir">
                <dt>Total</dt>
                <dd>{formatPrice(subtotal + SHIPPING)}</dd>
              </div>
            </dl>
            <Button to="/checkout" className="mt-7 w-full">
              Proceed to checkout <ArrowRight size={16} />
            </Button>
            <Link to="/products" className="mt-4 block text-center font-sans text-xs uppercase tracking-luxe text-noir/50 hover:text-gold-dark">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}
