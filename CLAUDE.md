# Project: Interactive Perfume Store

A complete online perfume store with ordering, built as a surprise for a friend who sells perfumes in Pakistan.
It is not a plain catalog. Two features make it memorable:

1. **Scent Journey** – every perfume has a short animated scene that shows how the scent *feels* (environment, mood, time of day), changing as the perfume evolves from top notes to base notes.
2. **Try Your Luck** – instead of a plain discount, the customer presses a button and a ball drops down a Plinko-style board and lands in a discount box. The discount for each perfume is fixed by the admin; the game only reveals it in a fun way.

Placeholders to replace later: `[STORE NAME]`, `[LOGO]`, `[BRAND COLORS]`, `[WHATSAPP NUMBER]`, `[PAYMENT ACCOUNT DETAILS]`.

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | **Next.js** with **TypeScript**, **App Router** |
| Rendering | **Server Components by default**; Client Components only where interactivity is needed |
| Styling | **Tailwind CSS** |
| UI components | **shadcn/ui** (restyled to match the luxury brand, never left at default look) |
| Animations | **Motion** (`motion/react`) + plain CSS animations/transitions |
| Forms & validation | **React Hook Form** + **Zod** (same Zod schemas validate on the server) |
| Cart state | **Zustand** with localStorage persistence |
| Backend | **Supabase**: Postgres, Auth (admin only), Storage (product images) |
| Hosting | **Vercel** |
| Code quality | **Strict TypeScript**, **ESLint**, **Prettier** |

No paid services in v1. Do not add a physics library; the Plinko board is animated with Motion.

---

## Architecture

**Feature-oriented.** Code is grouped by feature, not by file type. Keep nesting shallow.

```
src/
  app/                    # Routes only: pages, layouts, route handlers. Thin files that compose features.
    (shop)/               # Customer pages: home, shop, product/[slug], cart, checkout, order/[id]
    admin/                # Admin pages
  features/
    products/             # Product cards, grid, filters, product queries
    scent-journey/        # Scene components, 3-phase player, note-family → scene mapping
    try-your-luck/        # Plinko board, path generator, price reveal
    cart/                 # Zustand store, cart drawer, cart page parts
    checkout/             # Checkout form, Zod schema, server action to place order
    orders/               # Order queries, status updates (admin)
    admin/                # Admin-only UI: product form, settings form
  components/
    ui/                   # shadcn/ui components (restyled)
    layout/               # Header, footer, shared layout pieces
  lib/                    # Supabase clients, price formatting (PKR), shared utils
  types/                  # Shared TypeScript types (generated Supabase types live here)
```

Each feature folder exposes what other parts need through an `index.ts`. Features should not import from each other's internal files.

### Server vs Client Components
- Pages and data fetching are **Server Components**. Product data is fetched on the server from Supabase.
- Interactive pieces are small **Client Components** (`"use client"`) placed inside server pages:
  Plinko board, Scent Journey player, Add-to-cart button, cart drawer, checkout form, admin forms.
- Never turn a whole page into a Client Component just to animate one part of it.
- Mutations (place order, update product, change order status) use **Server Actions**, validated with Zod.

### Code conventions
- `strict: true` in tsconfig. No `any`; no `@ts-ignore` without a comment explaining why.
- ESLint and Prettier must pass before a stage is considered done.
- Components are small, reusable and typed with explicit props.
- File names in kebab-case (`plinko-board.tsx`), components in PascalCase.
- All prices handled as integers in PKR; formatted only at display time.

---

## Pages

### Customer side
| Page | Purpose |
|---|---|
| Home | Hero section, featured perfumes, "Find your scent by mood" section, short brand story |
| Shop | All perfumes in a grid. Filters: For him / For her / Unisex, mood, season, price |
| Product page | Photos, name, size, original price, **Scent Journey**, notes, mood tags, **Try Your Luck** button, Add to cart |
| Cart | Items, quantities, discounted prices, subtotal |
| Checkout | Guest checkout form + payment method |
| Order confirmed | Order number, summary, "Confirm on WhatsApp" button |
| Contact / About | WhatsApp, Instagram, delivery & return info |

### Admin side (`/admin`, login required)
| Page | Purpose |
|---|---|
| Login | Supabase email/password, one admin account |
| Orders | List of orders, filter by status, open an order, change status |
| Products | Add / edit / hide perfumes, upload photos, set notes, moods, **discount (0–25%)**, stock |
| Settings | Delivery charges per city, free-delivery threshold, WhatsApp number, payment account details |

---

## Feature 1: Scent Journey

**Goal:** a customer who cannot smell the perfume should still *feel* it.

### Behaviour
- Plays on the product page when the customer taps "Experience this scent" (and auto-plays once on first visit to that product).
- Lasts **6–8 seconds** in **3 phases**, matching how perfume behaves on skin:
  1. **Opening** (top notes) – first impression
  2. **Heart** (middle notes) – the main character
  3. **Dry-down** (base notes) – what lingers
- Each phase shows the note names fading in (e.g. "Bergamot · Lemon").
- Ends on a mood line, e.g. *"Best for: winter evenings · confident · date night"*.
- Always has **Skip** and **Replay** buttons. The **Add to cart** button stays visible the whole time.

### Scene library
Each note belongs to a *note family*. Each family maps to a visual environment. A perfume's 3 phases are built from the families of its top, heart and base notes.

| Note family | Example notes | Scene |
|---|---|---|
| Citrus | lemon, bergamot, orange | Bright sunny morning, light rays, floating citrus slices |
| Fresh / Aquatic | sea notes, mint, marine | Ocean at dusk, waves, cool blue mist |
| Floral | rose, jasmine, lavender | Garden with drifting petals, soft pink light |
| Green / Herbal | grass, tea, basil | Misty field after rain, dew drops |
| Woody | sandalwood, cedar, vetiver | Quiet forest, tall trees, warm sunlight between trunks |
| Oud / Smoky / Leather | oud, leather, incense | Dark warm room, glowing embers, slow smoke |
| Spicy | cardamom, pepper, saffron | Evening spice market, warm lanterns |
| Sweet / Gourmand | vanilla, tonka, caramel | Cozy café at night, warm glow, soft steam |
| Musk / Powdery | white musk, iris | Soft white clouds, silk-like movement |

### Implementation rules
- Scenes are Client Components using Motion; use plain CSS animation for simple looping effects (mist, glow, particles) to keep them light.
- Build scenes from **layered SVG/PNG + gradients + particles** (parallax, floating elements, color shifts). **No heavy 3D.**
- Must run smoothly (target 60fps) on a mid-range Android phone.
- Scenes are reusable components (`<Scene family="woody" />`), so adding a new perfume needs **only data**, not new code.
- Respect `prefers-reduced-motion`: show a static image + text instead.

---

## Feature 2: Try Your Luck (Plinko discount)

### Rules
- Every perfume has a **fixed discount set by the admin**: 0, 5, 10, 15, 20 or 25%. **Maximum is 25%** (enforced in the database).
- The board shows **5 boxes: 5% · 10% · 15% · 20% · 25%**.
- The ball **always lands in the box matching that perfume's discount**. Same perfume → same result every time.
- If a perfume has 0% discount, hide the button for that perfume.

### Flow
1. Product page shows the **original price** and a button: **"Try Your Luck"**.
2. Customer taps it → board appears → ball drops, bounces off pegs, lands in the correct box.
3. Box lights up, small confetti burst, text: **"You unlocked 15% OFF!"**
4. Price animates: original price gets a strikethrough, new price counts down to the discounted value.
5. The reveal is remembered (localStorage) so the product shows the discounted price on later visits.
6. If a customer adds to cart **without** playing, play the drop automatically first. Nobody should pay more just for skipping the game.

### How the animation must work
- **Do not** use free physics that might land in the wrong box.
- Use a **predetermined path**: the board has rows of pegs; at each row the ball goes left or right. Choose the left/right sequence so the ball ends in the target box, and shuffle the order of the moves so each drop looks different and natural.
- Add easing, small random wobble and bounce squash so it feels like real physics.
- Lasts about 2–3 seconds.

### Security
- The discount comes **only from the database**. At checkout the server recalculates every price from the database. Never trust prices or discounts sent from the browser.

---

## Cart and checkout

- **Guest checkout** (no customer accounts in v1).
- Form fields: full name, phone (Pakistani format `03XXXXXXXXX`, validated), city (dropdown from delivery zones), full address, optional notes.
- **Payment methods**:
  - **Cash on Delivery** (default)
  - **JazzCash / Easypaisa / Bank transfer** (manual): show the account details from Settings; customer enters transaction ID and can upload a screenshot.
- Delivery charge depends on city; free delivery above a threshold set in Settings.
- Order summary shows: original price, discount, discounted price, delivery charge, total, all in **PKR** (format `Rs 4,500`).
- After placing the order:
  - Save it in the database with status **Pending**.
  - Show the order number and a **"Confirm on WhatsApp"** button that opens `wa.me/[WHATSAPP NUMBER]` with a pre-filled message (order number, items, total, name, city).
- Reduce stock when an order is placed; show "Out of stock" when stock is 0.

---

## Database (Supabase)

**products**
- id, slug, name, gender (`men` | `women` | `unisex`), size_ml, price_pkr
- discount_percent (int, CHECK in (0,5,10,15,20,25))
- top_notes, heart_notes, base_notes (text arrays)
- top_family, heart_family, base_family (note family names from the scene library)
- moods (text array), occasions (text array), seasons (text array)
- description, images (array of storage URLs)
- stock (int), is_active (bool), is_featured (bool), created_at

**orders**
- id, order_number (human-friendly, e.g. `PF-1042`), customer_name, phone, city, address, notes
- payment_method (`cod` | `jazzcash` | `easypaisa` | `bank`), transaction_id, payment_screenshot_url
- subtotal, discount_total, delivery_charge, total
- status (`pending` | `confirmed` | `shipped` | `delivered` | `cancelled`), created_at

**order_items**
- id, order_id, product_id, product_name, unit_price, discount_percent, quantity, line_total
(store name and prices at the time of order, so later price changes don't affect old orders)

**delivery_zones**
- id, city, charge_pkr, is_active

**settings** (single row)
- whatsapp_number, free_delivery_threshold, payment_accounts (JSON), store_name, instagram_url

Row Level Security: the public can read active products and delivery zones and insert orders. Only the admin can read orders and edit everything else.

---

## Design direction

- Feel: **luxurious, dark and elegant**, like a high-end fragrance boutique. Deep background, warm accent color (gold/amber) until `[BRAND COLORS]` are provided.
- Typography: an elegant serif for headings, a clean sans-serif for body text.
- Lots of space, large product photos, smooth transitions between pages.
- **Mobile-first.** Most customers will visit on phones. Test every page at 375px width first.
- Fast: optimize images (Next.js Image), lazy-load scenes and the Plinko board.

---

## Build stages

Work **one stage at a time**. At the end of each stage, tell me how to test it and wait for my OK before starting the next.

1. **Setup & skeleton** – Next.js + TypeScript (strict) + Tailwind + shadcn/ui + ESLint + Prettier, feature folder structure, layout, header/footer, all customer pages with 6 fake perfumes from a local seed file.
2. **Database & admin** – Supabase tables, seed data, admin login, products CRUD with image upload, settings page.
3. **Cart & checkout** – cart, checkout form, server-side price calculation, orders saved, confirmation page with WhatsApp button, admin orders page with status updates.
4. **Try Your Luck** – Plinko board component, predetermined-path animation, price reveal, cart integration.
5. **Scent Journey** – scene components for each note family, 3-phase player, skip/replay, reduced-motion fallback. Start with one perfume, then all.
6. **Polish & launch** – mobile testing, performance, SEO basics (titles, descriptions, share images), deploy to Vercel, connect domain.

---

## Rules for working on this project

- Explain briefly what you are about to do before big changes.
- Ask before adding a new npm package that isn't in the stack above.
- Keep secrets in `.env.local`; never commit it. Provide a `.env.example`.
- Keep components small and reusable; perfume content must live in the database, not in code.
- After each stage, make sure `npm run build` and `npm run lint` pass with no errors.
- I'm still learning, so add short comments explaining tricky parts (especially the Plinko path logic and scene system).

## Not in v1 (maybe later)
- Card payments / payment gateway integration
- Customer accounts and order history
- Reviews and ratings
- Email notifications
