import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Share2, Check, ScanLine, Fingerprint, AlertTriangle } from 'lucide-react'
import { getProductByNfcId, nfcPassportUrl } from '../services/api.js'
import { CATEGORIES } from '../data/products.js'
import { formatPrice, formatDate } from '../utils/format.js'
import Loader from '../components/ui/Loader.jsx'
import ProductImage from '../components/product/ProductImage.jsx'

export default function NfcPassport() {
  const { nfcId } = useParams()
  const [product, setProduct] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setProduct(null)
    setNotFound(false)
    getProductByNfcId(nfcId).then((p) => (p ? setProduct(p) : setNotFound(true)))
  }, [nfcId])

  async function handleShare() {
    const url = nfcPassportUrl(nfcId)
    const shareData = {
      title: product ? `${product.name} · Digital Passport` : 'Digital Passport',
      text: 'Verified authentic by Speed up.',
      url,
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }
    } catch {
      /* user cancelled — fall through to copy */
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked — ignore */
    }
  }

  if (notFound) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-noir px-6 text-center text-cream">
        <AlertTriangle className="text-gold" size={40} />
        <h1 className="mt-6 font-display text-3xl">Passport not recognised</h1>
        <p className="mt-3 max-w-md font-sans text-sm text-cream/60">
          No product is registered to NFC tag <span className="text-gold">{nfcId}</span>. This may
          indicate a counterfeit. Please contact us to verify.
        </p>
        <Link to="/products" className="mt-8 font-sans text-xs uppercase tracking-luxe text-gold">
          Browse authentic collections →
        </Link>
      </div>
    )
  }
  if (!product) {
    return (
      <div className="min-h-[80vh] bg-noir">
        <Loader label="Reading passport" />
      </div>
    )
  }

  const isPerfume = product.category === 'perfume'

  const fields = [
    { label: 'Product', value: product.name },
    { label: 'Collection', value: CATEGORIES[product.category]?.label },
    { label: 'Serial Number', value: product.serialNumber, mono: true },
    { label: 'NFC Tag ID', value: product.nfcId, mono: true },
    { label: 'Production Date', value: formatDate(product.productionDate) },
    { label: 'Price', value: formatPrice(product.price) },
    { label: isPerfume ? 'Ingredients' : 'Materials', value: product.materials, full: true },
  ]

  return (
    <div className="min-h-screen bg-noir text-cream">
      {/* Hero image */}
      <div className="relative h-72 overflow-hidden md:h-96">
        <ProductImage
          src={product.images?.[0]}
          alt={product.name}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/50 to-transparent" />
        <div className="absolute left-1/2 top-6 -translate-x-1/2">
          <span className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-luxe text-gold">
            <ScanLine size={14} /> Digital Product Passport
          </span>
        </div>
      </div>

      <div className="mx-auto -mt-20 max-w-3xl px-5 pb-24 md:px-8">
        {/* Authenticity seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative mx-auto flex h-32 w-32 items-center justify-center"
        >
          <span className="absolute inset-0 animate-[shimmer_3s_linear_infinite] rounded-full bg-[linear-gradient(110deg,transparent,rgba(201,162,39,0.5),transparent)] bg-[length:200%_100%]" />
          <span className="absolute inset-0 rounded-full border-2 border-gold/50" />
          <span className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-noir-soft text-center">
            <ShieldCheck className="text-gold" size={28} />
            <span className="mt-1 font-sans text-[9px] uppercase tracking-luxe text-gold">
              Verified
            </span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-6 text-center"
        >
          <span className="font-sans text-xs uppercase tracking-luxe text-gold">
            {product.authenticity?.status || 'Authentic'} · Speed up
          </span>
          <h1 className="mt-3 font-display text-4xl font-medium md:text-5xl">{product.name}</h1>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-cream/60">
            {product.description}
          </p>
        </motion.div>

        {/* Details card */}
        <div className="mt-10 border border-cream/10 bg-noir-soft">
          <div className="flex items-center gap-2 border-b border-cream/10 px-6 py-4">
            <Fingerprint size={16} className="text-gold" />
            <span className="font-sans text-xs uppercase tracking-luxe text-cream/70">
              Passport Details
            </span>
          </div>
          <dl className="grid grid-cols-1 gap-px bg-cream/10 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.label} className={`bg-noir-soft p-5 ${f.full ? 'sm:col-span-2' : ''}`}>
                <dt className="font-sans text-[10px] uppercase tracking-luxe text-cream/40">
                  {f.label}
                </dt>
                <dd className={`mt-1.5 text-cream/90 ${f.mono ? 'font-mono text-sm' : 'font-sans text-sm'}`}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Ingredients note */}
        {product.ingredientsNote && (
          <div className="mt-8 border border-cream/10 bg-noir-soft p-6">
            <h2 className="font-display text-2xl text-cream">
              {product.ingredientsNoteTitle || (isPerfume ? 'Ingredients' : 'Materials')}
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-cream/65">
              {product.ingredientsNote}
            </p>
          </div>
        )}

        {/* Story */}
        <div className="mt-8 border border-cream/10 bg-noir-soft p-6">
          <h2 className="font-display text-2xl text-cream">The Maker’s Story</h2>
          <p className="mt-3 whitespace-pre-line font-sans text-sm leading-relaxed text-cream/65">{product.story}</p>
          <h3 className="mt-6 font-sans text-[11px] uppercase tracking-luxe text-gold">Care</h3>
          <p className="mt-2 font-sans text-sm leading-relaxed text-cream/60">
            {product.careInstructions}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleShare}
            className="flex flex-1 items-center justify-center gap-2 border border-cream/20 px-6 py-3 font-sans text-xs uppercase tracking-luxe text-cream transition-colors hover:border-gold hover:text-gold"
          >
            {copied ? (
              <>
                <Check size={15} /> Link copied
              </>
            ) : (
              <>
                <Share2 size={15} /> Share passport
              </>
            )}
          </button>
          <Link
            to={`/product/${product.id}`}
            className="flex flex-1 items-center justify-center gap-2 bg-gold px-6 py-3 font-sans text-xs uppercase tracking-luxe text-noir transition-colors hover:bg-gold-light"
          >
            View product & buy
          </Link>
        </div>

        <p className="mt-8 text-center font-sans text-[11px] leading-relaxed text-cream/30">
          This passport was retrieved from NFC tag{' '}
          <span className="text-cream/50">{product.nfcId}</span>. Authenticity is guaranteed by
          Speed up. If any detail looks incorrect, contact us before purchase.
        </p>
      </div>
    </div>
  )
}
