import { Search } from 'lucide-react'
import { CATEGORIES } from '../../data/products.js'

const filters = [
  { key: 'all', label: 'All' },
  ...Object.values(CATEGORIES).map((c) => ({ key: c.key, label: c.label })),
]

export default function FilterBar({ category, onCategory, search, onSearch }) {
  return (
    <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => onCategory(f.key)}
            className={`px-5 py-2 font-sans text-xs uppercase tracking-luxe transition-all ${
              category === f.key
                ? 'bg-noir text-cream'
                : 'border border-noir/15 text-noir/60 hover:border-gold hover:text-noir'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="relative w-full md:w-72">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-noir/40"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search the catalogue…"
          className="w-full border border-noir/15 bg-white py-2.5 pl-10 pr-3 font-sans text-sm text-noir placeholder:text-noir/40 focus:border-gold focus:outline-none"
        />
      </div>
    </div>
  )
}
