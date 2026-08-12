import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../services/api.js'
import ProductGrid from '../components/product/ProductGrid.jsx'
import FilterBar from '../components/product/FilterBar.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import Loader from '../components/ui/Loader.jsx'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState(null)

  useEffect(() => {
    let active = true
    setProducts(null)
    getProducts({ category, search }).then((data) => {
      if (active) setProducts(data)
    })
    return () => {
      active = false
    }
  }, [category, search])

  function handleCategory(next) {
    const p = new URLSearchParams(params)
    if (next === 'all') p.delete('category')
    else p.set('category', next)
    setParams(p, { replace: true })
  }

  return (
    <div className="bg-cream">
      <div className="border-b border-noir/10 bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle
            eyebrow="The Collections"
            title="Perfumes & Leather Goods"
            subtitle="Filter by collection or search the catalogue. Every piece is NFC verified."
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <FilterBar
          category={category}
          onCategory={handleCategory}
          search={search}
          onSearch={setSearch}
        />
        <div className="mt-10">
          {products ? <ProductGrid products={products} /> : <Loader label="Curating" />}
        </div>
      </div>
    </div>
  )
}
