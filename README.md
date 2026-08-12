# Speed up — Luxury Perfumes & Leather Goods (NFC Passport MVP)

A luxury e-commerce front-end for two collections — **Perfumes** and **Leather Goods** — where every
product carries an **NFC digital product passport**: tap the physical tag with a phone and a private
page opens showing authenticity, serial number, materials, the maker's story, and a verified seal.

Built with **React + Vite + Tailwind CSS**. Runs instantly on mock data, and is structured so a real
**Node + Express + MongoDB** backend drops in by editing a single file.

---

## 1. Run the project

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open **http://localhost:5173**.

Other scripts:

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

### Demo accounts (mock auth)

| Role  | Email              | Password |
|-------|--------------------|----------|
| Admin | `admin@speedup.com` | `admin`  |
| User  | `client@speedup.com`| `client` |

Log in as **admin** to access the dashboard at `/admin`. New registrations are stored in your browser's
localStorage. (This is mock auth with no real security — see the full-stack section to harden it.)

---

## 2. What's included

**Pages**

| Route             | Page                                                            |
|-------------------|-----------------------------------------------------------------|
| `/`               | Luxury home page (hero, value props, collections, featured, NFC)|
| `/products`       | Listing with category filter (Perfumes / Leather) + search      |
| `/product/:id`    | Product details — gallery, add to cart, link to passport        |
| `/nfc/:nfcId`     | **NFC digital passport** (full-screen, standalone)              |
| `/cart`           | Cart with quantity controls                                     |
| `/checkout`       | Checkout form + order confirmation (mock)                       |
| `/login`, `/register` | Authentication                                              |
| `/admin`          | Admin dashboard — add/edit/delete products, NFC link generator  |

**Features:** product browsing, filter + search, cart (localStorage-persisted), mock auth with roles,
admin CRUD, and the NFC passport experience with a Web-Share / copy-link button.

---

## 3. Project structure

```
src/
├─ main.jsx                 # mounts Router + Auth/Cart providers
├─ App.jsx                  # route table
├─ index.css                # Tailwind + base styles
├─ data/products.js         # mock catalogue (mirrors the future Mongo schema)
├─ services/api.js          # ← THE SEAM. All data access goes through here.
├─ context/                 # CartContext, AuthContext
├─ hooks/useLocalStorage.js
├─ utils/format.js          # price/date formatting
├─ components/
│  ├─ layout/   Navbar, Footer, Layout
│  ├─ ui/       Button, Badge, Loader, SectionTitle
│  ├─ product/  ProductCard, ProductGrid, FilterBar
│  └─ routing/  ProtectedRoute (admin guard)
└─ pages/                   # one file per route above
```

**Design system:** black (`noir`) / gold (`#C9A227`) / off-white (`cream`), with Cormorant Garamond
(display serif) + Inter (sans). Tokens live in `tailwind.config.js`. Fully responsive; the navbar
collapses into a drawer on mobile.

---

## 4. The data "seam" — why the backend swap is easy

Every component imports product data from **`src/services/api.js`** — never from `data/products.js`
directly. Each function is already `async` (returns a Promise) and simulates network latency. Today
the bodies read/write `localStorage`; to go full-stack you just replace the bodies with `fetch` calls:

```js
// today (mock)
export async function getProducts() {
  await delay()
  return readStore()
}

// full-stack — only this file changes
export async function getProducts({ category, search } = {}) {
  const qs = new URLSearchParams({ ...(category && {category}), ...(search && {search}) })
  const res = await fetch(`${API_BASE}/api/products?${qs}`)
  return res.json()
}
```

`API_BASE` already reads from `VITE_API_BASE_URL` (see `.env.example`).

---

## 5. Upgrading to Full-Stack (Node + Express + MongoDB + JWT)

Suggested structure to add alongside this app:

```
server/
├─ index.js                 # express app + mongoose connect
├─ models/
│  ├─ Product.js            # schema below
│  ├─ User.js               # name, email, passwordHash, role
│  └─ Order.js
├─ routes/
│  ├─ products.js           # GET /, GET /:id, POST, PUT/:id, DELETE/:id (admin)
│  ├─ nfc.js                # GET /:nfcId  → passport lookup
│  ├─ auth.js               # POST /register, POST /login → JWT
│  └─ orders.js
├─ middleware/auth.js       # verify JWT, requireAdmin
└─ .env                     # MONGO_URI, JWT_SECRET, PORT
```

**Product model (matches `data/products.js` exactly):**

```js
import mongoose from 'mongoose'

const ProductSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  category:    { type: String, enum: ['perfume', 'leather'], required: true },
  price:       { type: Number, required: true },
  description:  String,
  images:      [String],
  stock:       { type: Number, default: 0 },
  nfcId:       { type: String, required: true, unique: true, index: true },
  serialNumber: String,
  authenticity: { verified: { type: Boolean, default: true }, status: { type: String, default: 'Authentic' } },
  materials:    String,        // ingredients (perfume) / materials (leather)
  productionDate: String,
  story:        String,
  careInstructions: String,
  buyUrl:       String,
}, { timestamps: true })

export default mongoose.model('Product', ProductSchema)
```

**Steps:**
1. `cd server && npm init -y && npm i express mongoose cors dotenv jsonwebtoken bcryptjs`
2. Set `MONGO_URI` — use **MongoDB Atlas** (free cloud cluster) or a **local** `mongodb://localhost:27017/speedup`.
3. Build the routes above; protect POST/PUT/DELETE and `/admin` actions with the JWT `requireAdmin` middleware.
4. In the front-end, copy `.env.example` → `.env`, set `VITE_API_BASE_URL=http://localhost:4000`.
5. Replace each body in `src/services/api.js` with the matching `fetch` call. **No components change.**
6. Store the JWT (e.g. in localStorage via `AuthContext`) and send it as `Authorization: Bearer <token>`.

---

## 6. How NFC tags link to a product passport

The passport page lives at a stable URL: **`/nfc/:nfcId`** (e.g. `https://yourdomain.com/nfc/NFC-NI-7421`).
That URL is what you write onto the physical tag — tapping the tag opens the page, no app required.

**To program a tag:**
1. In **Admin → product row**, click the NFC link to copy its full passport URL
   (`https://yourdomain.com/nfc/<nfcId>`). The editor also shows this URL live as you type the NFC ID.
2. Buy **NTAG213/215/216** stickers or cards (NDEF-compatible; NTAG215 is the common choice).
3. On a phone, use a writer app such as **NFC Tools** (iOS/Android):
   - Add record → **URL/URI** → paste the passport URL → **Write**.
4. Tap the tag with any modern phone — the passport opens in the browser instantly.

**Per-unit vs per-SKU:** for true provenance, give each physical unit its own `nfcId` + `serialNumber`
(one tag = one item). For lighter use, one tag per product model is fine.

**Anti-counterfeit hardening (later, server-side):**
- Use NTAG **424 DNA** tags, which emit a cryptographically signed, rotating code (SUN/SDM) on each tap.
- Verify that signature in the backend `/api/nfc/:nfcId` route before returning the passport, and show
  a "tap count / last verified" status. Unknown or replayed IDs render the "Passport not recognised"
  warning the page already includes.

---

## 7. Notes & scope

- Cart, session, users, and product edits persist in **localStorage** (per browser) until the backend lands.
- Product images are remote Unsplash placeholders — swap the URLs in `data/products.js` or via Admin.
- Out of scope for this MVP: real payments, image upload, email, server-side order persistence.
