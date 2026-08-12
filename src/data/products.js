// Mock catalogue. Mirrors the future MongoDB schema 1:1 so the backend swap is painless.
// Perfume images are real local assets; leather images are Unsplash placeholders —
// replace them with real product photos via the Admin dashboard anytime.

export const CATEGORIES = {
  perfume: { key: 'perfume', label: 'Perfumes' },
  leather: { key: 'leather', label: 'Leather Goods' },
}

// Known-good Unsplash leather imagery used as placeholders across leather goods.
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`
const IMG = {
  tote: img('1584917865442-de89df76afd3'),
  toteAlt: img('1591561954557-26941169b49e'),
  wallet: img('1627123424574-724758594e93'),
  weekender: img('1547949003-9792a18a2601'),
  smallGoods: img('1606760227091-3dd870d97f1d'),
}

const CARE_EXOTIC =
  'Keep dry and away from direct sunlight and heat. Wipe with a soft dry cloth and condition twice a year with a conditioner made for exotic leather. Store flat in the dust bag.'
const CARE_PERFUME =
  'Store upright, away from direct sunlight and heat. Keep capped to preserve the top notes.'

export const initialProducts = [
  // ── Perfumes ────────────────────────────────────────────────────────────
  {
    id: 'p-001',
    name: 'Lele',
    category: 'perfume',
    price: 280,
    description:
      'A radiant heart of rose and berry wrapped in warm amber and soft musk, presented in a faceted rose gradient flacon. Sensual, modern, and unmistakably Speed up.',
    images: ['/products/lele.jpg'],
    stock: 24,
    nfcId: 'NFC-LELE-0001',
    serialNumber: 'LELE-2026-000001',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Damask Rose, Raspberry, Peony, Patchouli, White Musk, Vanilla',
    ingredientsNoteTitle: 'Warm, Sensual Harmony',
    ingredientsNote:
      'The drydown reveals a warm and sensual foundation featuring patchouli, white musk, and vanilla. Patchouli adds depth and earthiness, anchoring the scent with a refined woody contrast to the florals. White musk provides a soft, velvety warmth, while vanilla brings a gentle sweetness that lingers on the skin, ensuring a lasting, graceful finish.',
    productionDate: '2026-05-01',
    story: `Lele Chance Eau de Parfum, Pink

A timeless and enchanting floral chypre fragrance that captures the spirit of spontaneity and joyous possibility. With its lively yet sophisticated composition, this scent evokes the unexpected beauty of life’s special moments: a chance encounter, a fleeting smile, a memory made.

Fragrance Composition & Scent Story

🌶️ Top Notes: Bright & Spicy Spark
The fragrance opens with a vibrant burst of pink pepper, which brings a playful, spicy sparkle to the first impression. This zesty introduction creates an immediate sense of dynamic energy and unpredictability.

🌸 Heart Notes: Floral Elegance
As the top notes soften, jasmine and iris unfurl in the heart of the fragrance. Jasmine lends a lush, luminous floral character that feels feminine and graceful, while iris adds a refined powderiness and subtle elegance. Together, they create a floral bouquet that’s both radiant and rich, a modern classic in perfumery.`,
    careInstructions: CARE_PERFUME,
    buyUrl: '#',
  },
  {
    id: 'p-002',
    name: 'Dion',
    category: 'perfume',
    price: 290,
    description:
      'A refined woody amber eau de parfum, with bright bergamot opening into oud, cedar, and a warm amber drydown. Confident and enduring.',
    images: [],
    stock: 20,
    nfcId: 'NFC-DION-0001',
    serialNumber: 'DION-2026-000001',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Bergamot, Oud, Cedarwood, Amber, Vetiver, Tonka Bean',
    productionDate: '2026-05-01',
    story:
      'Dion is the Speed up signature for him, a woody amber composition built to last from morning into evening. Each bottle carries its own NFC passport.',
    careInstructions: CARE_PERFUME,
    buyUrl: '#',
  },

  // ── Leather Goods ─────────────────────────────────────────────────────────
  {
    id: 'l-001',
    name: 'Python Top Handle Bag',
    category: 'leather',
    price: 2400,
    description:
      'A structured top handle bag in genuine glazed python, finished by hand with a palladium clasp. Bold scales, quiet confidence.',
    images: [IMG.tote, IMG.toteAlt],
    stock: 6,
    nfcId: 'NFC-LTH-0001',
    serialNumber: 'LTH-2026-000001',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Responsibly sourced glazed python, kidskin lining, palladium hardware',
    productionDate: '2026-03-12',
    story:
      'Each python skin is matched and cut by hand so the scale pattern flows symmetrically across the front panel, so no two bags are ever identical.',
    careInstructions: CARE_EXOTIC,
    buyUrl: '#',
  },
  {
    id: 'l-002',
    name: 'Python Continental Wallet',
    category: 'leather',
    price: 680,
    description:
      'A slim continental wallet in matte python with twelve card slots and a glazed scale exterior that catches the light.',
    images: [IMG.wallet],
    stock: 14,
    nfcId: 'NFC-LTH-0002',
    serialNumber: 'LTH-2026-000002',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Responsibly sourced python, lambskin lining, gilded edge paint',
    productionDate: '2026-02-20',
    story:
      'The natural ridge of the python spine runs the length of the wallet, a signature we leave deliberately uncut.',
    careInstructions: CARE_EXOTIC,
    buyUrl: '#',
  },
  {
    id: 'l-003',
    name: 'Ostrich Weekender',
    category: 'leather',
    price: 3200,
    description:
      'A weekend duffle in full quill ostrich with solid brass fittings. The unmistakable quill bumps soften beautifully with use.',
    images: [IMG.weekender],
    stock: 4,
    nfcId: 'NFC-LTH-0003',
    serialNumber: 'LTH-2026-000003',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Full quill ostrich, vegetable tanned trim, solid brass hardware',
    productionDate: '2026-03-01',
    story:
      'Only the prime crown of each ostrich hide carries the dense quill pattern. We use that section alone for the body of the Weekender.',
    careInstructions: CARE_EXOTIC,
    buyUrl: '#',
  },
  {
    id: 'l-004',
    name: 'Ostrich Tote',
    category: 'leather',
    price: 2600,
    description:
      'A roomy structured tote in full quill ostrich with edges burnished by hand. Supple, lightweight, and built to age for decades.',
    images: [IMG.toteAlt, IMG.tote],
    stock: 7,
    nfcId: 'NFC-LTH-0004',
    serialNumber: 'LTH-2026-000004',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Full quill ostrich, cotton twill lining, 24k plated hardware',
    productionDate: '2026-03-18',
    story:
      'Ostrich is among the most durable leathers in the world. This tote is made to be the one you reach for every day, for years.',
    careInstructions: CARE_EXOTIC,
    buyUrl: '#',
  },
  {
    id: 'l-005',
    name: 'Crocodile Briefcase',
    category: 'leather',
    price: 5800,
    description:
      'A commanding briefcase in glossy Nile crocodile with solid brass locks. The pinnacle of the maison’s leather craft.',
    images: [IMG.weekender],
    stock: 3,
    nfcId: 'NFC-LTH-0005',
    serialNumber: 'LTH-2026-000005',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Responsibly sourced Nile crocodile, vegetable tanned trim, solid brass hardware',
    productionDate: '2026-04-02',
    story:
      'Over sixty hours of handwork. The symmetrical belly tiles are matched across the front so the scale pattern reads as one continuous surface.',
    careInstructions: CARE_EXOTIC,
    buyUrl: '#',
  },
  {
    id: 'l-006',
    name: 'Crocodile Card Case',
    category: 'leather',
    price: 890,
    description:
      'A slim card case in glossy crocodile with a gilded edge, everyday luxury at its most discreet.',
    images: [IMG.smallGoods],
    stock: 12,
    nfcId: 'NFC-LTH-0006',
    serialNumber: 'LTH-2026-000006',
    authenticity: { verified: true, status: 'Authentic' },
    materials: 'Responsibly sourced crocodile, micro suede lining, gilded edge paint',
    productionDate: '2026-04-15',
    story:
      'Proof that the maison’s obsession scales down: the same matched tile craft as the briefcase, in the palm of your hand.',
    careInstructions: CARE_EXOTIC,
    buyUrl: '#',
  },
]
