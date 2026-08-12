import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles, Hand, ArrowRight } from 'lucide-react'
import { getProducts } from '../services/api.js'
import ProductGrid from '../components/product/ProductGrid.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import Button from '../components/ui/Button.jsx'
import Loader from '../components/ui/Loader.jsx'

const HERO_IMG =
  'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1600&q=80'

export default function Home() {
  const [featured, setFeatured] = useState(null)

  useEffect(() => {
    getProducts().then((all) => setFeatured(all.slice(0, 4)))
  }, [])

  return (
    <div>
      {/* Hero — fills the viewport below the navbar; svh keeps it correct on mobile */}
      <section className="relative flex min-h-[calc(100svh-5.25rem)] items-center overflow-hidden bg-noir text-cream md:min-h-[calc(100svh-5.9rem)]">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          src="/hero.mp4"
          poster={HERO_IMG}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/60 to-noir/30" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto max-w-7xl px-5 md:px-8"
        >
          <span className="font-sans text-xs uppercase tracking-luxe text-gold">
            Perfumery · Leather Atelier
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-tight md:text-7xl">
            Objects of desire, with a <span className="text-gold">verified soul.</span>
          </h1>
          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-cream/70">
            Fragrances composed by hand and leather stitched by hand. Tap each piece with your phone to
            reveal its NFC digital passport, proof of authenticity, and the story behind the craft.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button to="/products">
              Explore Collections <ArrowRight size={16} />
            </Button>
            <Button to="/products?category=perfume" variant="outline">
              Discover Perfumes
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Value props */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-y-16 px-6 py-24 md:grid-cols-3 md:gap-x-16 md:py-32">
          {[
            { icon: ShieldCheck, title: 'NFC Authenticity', text: 'Every piece carries a tamper aware digital passport you can verify with a tap.' },
            { icon: Hand, title: 'Made by Hand', text: 'Composed and stitched in our atelier, numbered and signed by the maker.' },
            { icon: Sparkles, title: 'Owned for Life', text: 'Materials chosen to age beautifully. Slow luxury, not seasonal fashion.' },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="flex flex-col items-center text-center"
            >
              <v.icon className="text-gold" size={22} strokeWidth={1.25} />
              <h3 className="mt-6 font-display text-2xl font-medium text-noir">{v.title}</h3>
              <p className="mt-3 max-w-[15rem] font-sans text-sm leading-relaxed text-noir/50">
                {v.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Two collections split */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-16 md:grid-cols-2 md:px-8">
        {[
          {
            to: '/products?category=perfume',
            label: 'The Perfumes',
            img: '/products/lele.jpg',
          },
          {
            to: '/products?category=leather',
            label: 'The Leather Goods',
            img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
          },
        ].map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="group relative flex h-80 items-end overflow-hidden md:h-[28rem]"
          >
            <img
              src={c.img}
              alt={c.label}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/80 to-transparent" />
            <div className="relative p-8">
              <h3 className="font-display text-3xl text-cream">{c.label}</h3>
              <span className="mt-2 flex items-center gap-2 font-sans text-xs uppercase tracking-luxe text-gold">
                Shop now <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* Featured */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle
            eyebrow="Curated"
            title="The Signature Edit"
            subtitle="A small selection from Speed up, each with its own NFC passport."
          />
          <div className="mt-12">
            {featured ? <ProductGrid products={featured} /> : <Loader />}
          </div>
          <div className="mt-12 text-center">
            <Button to="/products" variant="dark">
              View all collections
            </Button>
          </div>
        </div>
      </section>

      {/* NFC story band */}
      <section className="bg-noir py-20 text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <span className="font-sans text-xs uppercase tracking-luxe text-gold">
              The Digital Passport
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">
              Tap. Verify. Believe.
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed text-cream/65">
              Embedded in every product is an NFC tag. Hold your phone to it and a private passport
              page opens instantly: serial number, production date, materials, the maker’s story,
              and a verified authenticity seal. No app. No account. Just proof.
            </p>
            <div className="mt-8">
              <Button to="/products" variant="outline">
                See a passport <ArrowRight size={16} />
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="/products/lele.jpg"
              alt="Lele perfume with NFC passport"
              className="aspect-square w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 flex items-center gap-2 bg-gold px-5 py-3 font-sans text-xs uppercase tracking-luxe text-noir shadow-card">
              <ShieldCheck size={16} /> Verified Authentic
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
