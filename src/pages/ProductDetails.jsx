import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, ScanLine, Minus, Plus, ArrowLeft, Check } from 'lucide-react'
import { getProductById } from '../services/api.js'
import { CATEGORIES } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, formatDate } from '../utils/format.js'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'
import Loader from '../components/ui/Loader.jsx'
import ProductImage from '../components/product/ProductImage.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setProduct(null)
    setNotFound(false)
    getProductById(id).then((p) => (p ? setProduct(p) : setNotFound(true)))
  }, [id])

  function handleAdd() {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  if (notFound) {
    return (
      <div className="py-32 text-center">
        <p className="font-display text-3xl text-noir">Product not found</p>
        <Link to="/products" className="mt-4 inline-block font-sans text-sm uppercase tracking-luxe text-gold-dark">
          Back to collections
        </Link>
      </div>
    )
  }
  if (!product) return <Loader label="Loading piece" />

  const images = product.images?.length ? product.images : []

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <Link to="/products" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-luxe text-noir/50 hover:text-gold-dark">
          <ArrowLeft size={14} /> Collections
        </Link>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-2 md:px-8">
        {/* Gallery */}
        <div>
          <motion.div
            key={active}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            className="aspect-[4/5] overflow-hidden bg-cream-dark"
          >
            <ProductImage src={images[active]} alt={product.name} className="h-full w-full object-cover" />
          </motion.div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-20 w-16 overflow-hidden border ${
                    active === i ? 'border-gold' : 'border-noir/10'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <Badge>{CATEGORIES[product.category]?.label}</Badge>
            {product.authenticity?.verified && (
              <Badge>
                <ShieldCheck size={12} /> {product.authenticity.status}
              </Badge>
            )}
          </div>

          <h1 className="mt-5 font-display text-4xl font-medium text-noir md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 font-display text-2xl text-gold-dark">{formatPrice(product.price)}</p>

          <p className="mt-6 font-sans text-sm leading-relaxed text-noir/65">{product.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-noir/10 py-6 font-sans text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-luxe text-noir/40">Serial No.</dt>
              <dd className="mt-1 text-noir">{product.serialNumber}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-luxe text-noir/40">Production</dt>
              <dd className="mt-1 text-noir">{formatDate(product.productionDate)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] uppercase tracking-luxe text-noir/40">
                {product.category === 'perfume' ? 'Ingredients' : 'Materials'}
              </dt>
              <dd className="mt-1 text-noir/80">{product.materials}</dd>
              {product.ingredientsNote && (
                <div className="mt-4">
                  {product.ingredientsNoteTitle && (
                    <p className="font-display text-lg text-noir">{product.ingredientsNoteTitle}</p>
                  )}
                  <p className="mt-1.5 leading-relaxed text-noir/65">{product.ingredientsNote}</p>
                </div>
              )}
            </div>
          </dl>

          {/* Quantity + add */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-noir/15">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-3 text-noir/60 hover:text-noir" aria-label="Decrease">
                <Minus size={15} />
              </button>
              <span className="w-10 text-center font-sans text-sm text-noir">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3 py-3 text-noir/60 hover:text-noir" aria-label="Increase">
                <Plus size={15} />
              </button>
            </div>
            <Button onClick={handleAdd} className="flex-1 md:flex-none">
              {added ? (
                <>
                  <Check size={16} /> Added
                </>
              ) : (
                'Add to cart'
              )}
            </Button>
          </div>

          <p className="mt-3 font-sans text-xs text-noir/45">
            {product.stock > 0 ? `${product.stock} in stock` : 'Made to order'}
          </p>

          {/* NFC passport link */}
          <Link
            to={`/nfc/${product.nfcId}`}
            className="mt-8 flex items-center justify-between border border-gold/40 bg-gold/5 px-5 py-4 transition-colors hover:bg-gold/10"
          >
            <span className="flex items-center gap-3 font-sans text-sm text-noir">
              <ScanLine className="text-gold-dark" size={20} />
              View this product’s NFC digital passport
            </span>
            <span className="font-sans text-xs uppercase tracking-luxe text-gold-dark">Open →</span>
          </Link>

          {/* Story + care */}
          <div className="mt-10 space-y-6 font-sans text-sm leading-relaxed text-noir/65">
            <div>
              <h3 className="font-display text-lg text-noir">The Story</h3>
              <p className="mt-2 whitespace-pre-line">{product.story}</p>
            </div>
            <div>
              <h3 className="font-display text-lg text-noir">Care</h3>
              <p className="mt-2">{product.careInstructions}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
