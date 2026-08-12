import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { UserPlus, Phone, Mail, Globe, Share2, Check, AlertTriangle } from 'lucide-react'
import { getCardBySlug } from '../data/cards.js'

// Build a vCard (.vcf) string from a card record.
function buildVCard(c) {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${c.name}`,
    `N:${c.name};;;;`,
    c.title && `TITLE:${c.title}`,
    c.company && `ORG:${c.company}`,
    c.phone && `TEL;TYPE=CELL:${c.phone}`,
    c.email && `EMAIL;TYPE=WORK:${c.email}`,
    c.website && `URL:${c.website}`,
    c.address && `ADR;TYPE=WORK:;;${c.address};;;;`,
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\n')
}

export default function BusinessCard() {
  const { slug } = useParams()
  const card = getCardBySlug(slug)
  const [copied, setCopied] = useState(false)

  if (!card) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#16224a] px-6 text-center text-white">
        <AlertTriangle className="text-[#5aa7e0]" size={40} />
        <h1 className="mt-6 text-2xl font-semibold">Card not found</h1>
        <p className="mt-3 max-w-md text-sm text-white/60">
          No business card is registered to “{slug}”.
        </p>
        <Link to="/" className="mt-8 text-sm uppercase tracking-widest text-[#5aa7e0]">
          Go to Speed up →
        </Link>
      </div>
    )
  }

  function saveContact() {
    const blob = new Blob([buildVCard(card)], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${card.slug}.vcf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  async function shareCard() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: card.name, text: `${card.name} — ${card.company}`, url })
        return
      }
    } catch {
      /* cancelled */
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked */
    }
  }

  const primaryBtn =
    'flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f80c8] px-6 py-3.5 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-[#3a90db]'
  const secondaryBtn =
    'flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:border-[#5aa7e0] hover:text-[#5aa7e0]'

  return (
    <div className="flex min-h-screen flex-col items-center bg-[#16224a] px-5 py-10 text-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Card */}
        <img
          src={card.image}
          alt={`${card.name} — ${card.company}`}
          className="w-full rounded-2xl shadow-2xl"
        />

        {/* Name block */}
        <div className="mt-8 text-center">
          <h1 className="text-3xl font-semibold">{card.name}</h1>
          {card.title && <p className="mt-1 text-white/70">{card.title}</p>}
          {card.company && <p className="text-[#5aa7e0]">{card.company}</p>}
        </div>

        {/* Actions */}
        <div className="mt-8 grid gap-3">
          <button onClick={saveContact} className={primaryBtn}>
            <UserPlus size={17} /> Save contact
          </button>

          {card.phone && (
            <a href={`tel:${card.phone}`} className={secondaryBtn}>
              <Phone size={16} /> Call
            </a>
          )}
          {card.email && (
            <a href={`mailto:${card.email}`} className={secondaryBtn}>
              <Mail size={16} /> Email
            </a>
          )}
          {card.website && (
            <a href={card.website} target="_blank" rel="noreferrer" className={secondaryBtn}>
              <Globe size={16} /> Website
            </a>
          )}

          <button onClick={shareCard} className={secondaryBtn}>
            {copied ? (
              <>
                <Check size={16} /> Link copied
              </>
            ) : (
              <>
                <Share2 size={16} /> Share card
              </>
            )}
          </button>
        </div>

        <p className="mt-10 text-center text-[11px] uppercase tracking-widest text-white/30">
          Powered by Speed up · NFC Card
        </p>
      </motion.div>
    </div>
  )
}
