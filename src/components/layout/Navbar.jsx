import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import Logo from '../ui/Logo.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Collections' },
  { to: '/products?category=perfume', label: 'Perfumes' },
  { to: '/products?category=leather', label: 'Leather Goods' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-noir/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        {/* Brand */}
        <Link to="/" className="group flex flex-col leading-none">
          <Logo
            tone="gold"
            height="h-9 md:h-11"
            className="transition-colors group-hover:text-gold-light"
          />
          <span className="mt-2 font-sans text-[9px] uppercase tracking-luxe text-cream/40">
            Perfumery · Leather Atelier
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `font-sans text-xs uppercase tracking-luxe transition-colors ${
                  isActive ? 'text-gold' : 'text-cream/70 hover:text-gold'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {isAdmin && (
            <Link
              to="/admin"
              className="hidden items-center gap-1.5 font-sans text-xs uppercase tracking-luxe text-cream/70 hover:text-gold md:flex"
            >
              <LayoutDashboard size={15} /> Admin
            </Link>
          )}

          {isAuthenticated ? (
            <div className="hidden items-center gap-3 md:flex">
              <span className="font-sans text-xs text-cream/60">{user.name.split(' ')[0]}</span>
              <button
                onClick={handleLogout}
                className="text-cream/70 transition-colors hover:text-gold"
                aria-label="Log out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden text-cream/70 transition-colors hover:text-gold md:block"
              aria-label="Account"
            >
              <User size={18} />
            </Link>
          )}

          <Link to="/cart" className="relative text-cream/80 transition-colors hover:text-gold" aria-label="Cart">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-noir">
                {count}
              </span>
            )}
          </Link>

          <button
            className="text-cream lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-cream/10 bg-noir-soft lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.label}
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-2 font-sans text-sm uppercase tracking-luxe ${
                      isActive ? 'text-gold' : 'text-cream/70'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 border-t border-cream/10 pt-3">
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="block py-2 font-sans text-sm uppercase tracking-luxe text-cream/70"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {isAuthenticated ? (
                  <button
                    onClick={handleLogout}
                    className="py-2 font-sans text-sm uppercase tracking-luxe text-cream/70"
                  >
                    Log out
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="block py-2 font-sans text-sm uppercase tracking-luxe text-cream/70"
                  >
                    Login / Register
                  </Link>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
