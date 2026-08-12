import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products }) {
  if (!products?.length) {
    return (
      <div className="py-20 text-center font-sans text-sm uppercase tracking-luxe text-noir/40">
        No products found.
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}
