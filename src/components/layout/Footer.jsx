import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter } from 'lucide-react'
import Logo from '../ui/Logo.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-noir text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Logo tone="cream" height="h-12" />
          <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-cream/50">
            Fragrances composed by hand and leather stitched by hand, each piece carrying a verified
            digital passport. Crafted slowly, owned for life.
          </p>
          <div className="mt-5 flex gap-4 text-cream/50">
            <a href="#" aria-label="Instagram" className="hover:text-gold"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook" className="hover:text-gold"><Facebook size={18} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-gold"><Twitter size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-luxe text-gold">Brand</h4>
          <ul className="mt-4 space-y-2 font-sans text-sm text-cream/60">
            <li><Link to="/products" className="hover:text-gold">All Collections</Link></li>
            <li><Link to="/products?category=perfume" className="hover:text-gold">Perfumes</Link></li>
            <li><Link to="/products?category=leather" className="hover:text-gold">Leather Goods</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-luxe text-gold">Account</h4>
          <ul className="mt-4 space-y-2 font-sans text-sm text-cream/60">
            <li><Link to="/login" className="hover:text-gold">Login</Link></li>
            <li><Link to="/register" className="hover:text-gold">Register</Link></li>
            <li><Link to="/cart" className="hover:text-gold">Cart</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center font-sans text-[11px] uppercase tracking-luxe text-cream/30">
        © {new Date().getFullYear()} Speed up. Demo MVP. All rights reserved.
      </div>
    </footer>
  )
}
