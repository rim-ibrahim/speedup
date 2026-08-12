import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, ShoppingBag } from 'lucide-react'
import { CATEGORIES } from '../../data/products.js'
import { useCart } from '../../context/CartContext.jsx'
import { formatPrice } from '../../utils/format.js'
import ProductImage from './ProductImage.jsx'

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group flex flex-col overflow-hidden border border-noir/10 bg-white"
    >
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden">
        <div className="aspect-[4/5] overflow-hidden bg-cream-dark">
          <ProductImage
            src={product.images?.[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-noir/80 px-3 py-1 font-sans text-[10px] uppercase tracking-luxe text-cream">
          {CATEGORIES[product.category]?.label}
        </span>
        {product.authenticity?.verified && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-gold/90 px-2.5 py-1 font-sans text-[10px] uppercase tracking-wide text-noir">
            <ShieldCheck size={12} /> NFC
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-xl font-medium text-noir transition-colors group-hover:text-gold-dark">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 font-sans text-xs leading-relaxed text-noir/50">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-lg text-noir">{formatPrice(product.price)}</span>
          <button
            onClick={() => addItem(product)}
            className="flex items-center gap-1.5 border border-noir/15 px-3 py-2 font-sans text-[11px] uppercase tracking-luxe text-noir transition-colors hover:border-gold hover:bg-noir hover:text-cream"
          >
            <ShoppingBag size={13} /> Add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
