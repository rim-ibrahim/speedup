// NFC digital business cards. Each physical card's chip links to /card/<slug>.
// Leave a contact field empty ('') and its action button simply won't show.

export const CARDS = [
  {
    slug: 'ma-anna-nucos',
    name: 'Ma Anna Nucos',
    title: 'General Manager',
    company: 'Speedup Provider LLC',
    image: '/card/ma-anna-nucos.png',
    phone: '', // e.g. '+971500000000'
    email: '', // e.g. 'anna@speedupprovider.com'
    website: '', // e.g. 'https://speedupprovider.com'
    address: '',
  },
]

export const getCardBySlug = (slug) => CARDS.find((c) => c.slug === slug) || null
