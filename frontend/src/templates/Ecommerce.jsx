import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Backpack,
  CheckCircle2,
  Coffee,
  Footprints,
  Glasses,
  Headphones,
  Heart,
  Lamp,
  RotateCcw,
  Search,
  Shirt,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Watch,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const products = [
  {
    id: 1,
    name: 'Aero Wireless ANC Headphones',
    category: 'Electronics',
    price: 7999,
    old: 10999,
    icon: Headphones,
    art: 'a',
    rating: 4.9,
    tag: 'Best Seller',
  },
  {
    id: 2,
    name: 'Chrono AMOLED Smart Watch',
    category: 'Electronics',
    price: 11499,
    old: 14999,
    icon: Watch,
    art: 'b',
    rating: 4.8,
    tag: '2026 Drop',
  },
  {
    id: 3,
    name: 'TrailPro Carbon Running Shoes',
    category: 'Fashion',
    price: 4999,
    old: 6499,
    icon: Footprints,
    art: 'c',
    rating: 4.7,
    tag: '-23%',
  },
  {
    id: 4,
    name: 'Urban Waterproof Tech Backpack',
    category: 'Accessories',
    price: 3499,
    icon: Backpack,
    art: 'd',
    rating: 4.9,
  },
  {
    id: 5,
    name: 'Organic Supima Oversized Tee',
    category: 'Fashion',
    price: 1299,
    icon: Shirt,
    art: 'e',
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Aviator Polarised Titanium Shades',
    category: 'Accessories',
    price: 2499,
    icon: Glasses,
    art: 'a',
    rating: 4.5,
    tag: 'New',
  },
  {
    id: 7,
    name: 'Minimalist Arc Touch Desk Lamp',
    category: 'Home & Living',
    price: 2199,
    icon: Lamp,
    art: 'b',
    rating: 4.8,
  },
  {
    id: 8,
    name: 'Chikmagalur Pour-Over Coffee Kit',
    category: 'Home & Living',
    price: 1799,
    icon: Coffee,
    art: 'c',
    rating: 4.9,
  },
]

const cats = [
  { name: 'All', count: 8, icon: Sparkles },
  { name: 'Electronics', count: 124, icon: Headphones },
  { name: 'Fashion', count: 312, icon: Shirt },
  { name: 'Home & Living', count: 86, icon: Lamp },
  { name: 'Accessories', count: 148, icon: Glasses },
]

const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

export default function Ecommerce() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [cart, setCart] = useState({ 1: 1 })
  const [wish, setWish] = useState({ 1: true })
  const [activeCat, setActiveCat] = useState('All')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [checkedOut, setCheckedOut] = useState(false)
  const closeRef = useRef(null)
  const cartBtnRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const btn = cartBtnRef.current
    return () => {
      window.removeEventListener('keydown', onKey)
      btn?.focus()
    }
  }, [open])

  const shownProducts = products.filter((p) => {
    const matchCat = activeCat === 'All' || p.category === activeCat
    const matchQ = !query.trim() || p.name.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0)
  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find((x) => x.id === Number(id))
    return sum + (p ? p.price * qty : 0)
  }, 0)

  const add = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
    setCheckedOut(false)
    setOpen(true)
  }
  const inc = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
  const dec = (id) =>
    setCart((c) => {
      const n = (c[id] || 0) - 1
      if (n <= 0) {
        const copy = { ...c }
        delete copy[id]
        return copy
      }
      return { ...c, [id]: n }
    })
  const toggleWish = (id) => setWish((w) => ({ ...w, [id]: !w[id] }))

  return (
    <div className="bz" id="top">
      <div className="bz-banner">
        <div className="t-wrap bz-banner__in">
          <span>Free same-day metro shipping over ₹999 · COD & UPI Instant Pay</span>
          <span className="bz-banner__promo">Code: NOVA15 for 15% Off</span>
        </div>
      </div>

      <TplNav
        brand="NovaStore D2C"
        links={['Shop', 'Categories', 'Drops', 'Bestsellers', 'Support']}
        extra={
          <div className="bz-nav-acts">
            <button
              ref={cartBtnRef}
              type="button"
              className="bz-nav-cart"
              onClick={() => {
                setCheckedOut(false)
                setOpen(true)
              }}
              aria-label={`Open shopping cart with ${totalCount} items`}
            >
              <ShoppingBag size={17} />
              <span>Cart</span>
              {totalCount > 0 && <span className="bz-nav-cart__badge">{totalCount}</span>}
            </button>
          </div>
        }
      />

      {/* Photographic Product Hero */}
      <section className="bz-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/ecommerce.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap bz-hero__grid">
          <div className="bz-hero__copy">
            <span className="t-eyebrow">
              {customizer?.customData?.heroEyebrow || 'Curated Indian D2C Flagship · 2026'}
            </span>
            <h1
              className={`t-h1 ${isEditing ? 't-editable' : ''}`}
              contentEditable={isEditing}
              suppressContentEditableWarning
              onBlur={(e) =>
                customizer?.updateField &&
                customizer.updateField('heroTitle', e.currentTarget.innerText.trim())
              }
            >
              {customizer?.customData?.heroTitle || (
                <>Precision essentials for <em>modern living</em>.</>
              )}
            </h1>
            <p
              className={`t-lead ${isEditing ? 't-editable' : ''}`}
              contentEditable={isEditing}
              suppressContentEditableWarning
              onBlur={(e) =>
                customizer?.updateField &&
                customizer.updateField('heroLead', e.currentTarget.innerText.trim())
              }
            >
              {customizer?.customData?.heroLead ||
                'Minimalist audio, titanium wearables, and sustainable everyday carry engineered in India with 24-hour dispatch across 18,000+ pin codes.'}
            </p>
            <div className="bz-hero__actions">
              <a href="#shop" className="t-btn t-btn--p">
                Shop the Drop <ArrowRight size={16} />
              </a>
              <a href="#cats" className="t-btn t-btn--o">
                Browse Categories
              </a>
            </div>
            <div className="bz-hero__perks">
              <div>
                <Truck size={16} />
                <span>24h Express Dispatch</span>
              </div>
              <div>
                <RotateCcw size={16} />
                <span>30-Day Easy Returns</span>
              </div>
              <div>
                <ShieldCheck size={16} />
                <span>2-Year India Warranty</span>
              </div>
            </div>
          </div>

          <div className="bz-hero__feature">
            <div className="bz-hero__card t-glass t-glow-border">
              <div className="bz-hero__thumb t-art t-art--a">
                <Headphones size={48} />
                <span className="bz-tag">Flagship Drop</span>
              </div>
              <div className="bz-hero__meta">
                <h3>Aero Wireless ANC</h3>
                <p>45dB hybrid noise cancellation, 40h battery life & spatial audio tuned for studio clarity.</p>
                <div className="bz-hero__row">
                  <span className="bz-price">
                    ₹7,999 <em>₹10,999</em>
                  </span>
                  <button type="button" className="t-btn t-btn--p t-btn--sm" onClick={() => add(1)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="t-sec t-sec--alt" id="cats">
        <div className="t-wrap">
          <Head center eyebrow="Collections" title="Shop by Category" sub="Click any collection to filter products live." />
          <div className="bz-cats">
            {cats.map((c) => {
              const Icon = c.icon
              const isOn = activeCat === c.name
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setActiveCat(c.name)}
                  className={`bz-cat t-card-shine ${isOn ? 'is-active' : ''}`}
                >
                  <span className="bz-cat__icon">
                    <Icon size={22} />
                  </span>
                  <div>
                    <strong>{c.name}</strong>
                    <small>{c.count} products</small>
                  </div>
                  <ArrowRight size={16} className="bz-cat__arrow" />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="t-sec" id="shop">
        <div className="t-wrap">
          <div className="bz-shop-head">
            <Head
              eyebrow="Trending Now"
              title={activeCat === 'All' ? 'Bestselling D2C Picks' : `${activeCat} Collection`}
              sub="Every item includes GST invoicing, UPI cashback & express metro delivery."
            />
            <div className="bz-search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search headphones, shoes, watch..."
                aria-label="Search products"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="bz-grid">
            {shownProducts.map((p) => {
              const Icon = p.icon
              const isWish = !!wish[p.id]
              return (
                <div key={p.id} className="bz-card t-card-shine">
                  <div className={`bz-card__thumb t-art t-art--${p.art}`}>
                    <Icon size={44} className="bz-card__icon" />
                    {p.tag && <span className="bz-tag">{p.tag}</span>}
                    <button
                      type="button"
                      className={`bz-card__wish ${isWish ? 'is-active' : ''}`}
                      onClick={() => toggleWish(p.id)}
                      aria-label={isWish ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart size={16} fill={isWish ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="bz-card__body">
                    <div className="bz-card__rating">
                      <Star size={13} fill="currentColor" /> {p.rating} · {p.category}
                    </div>
                    <h3>{p.name}</h3>
                    <div className="bz-card__foot">
                      <span className="bz-price">
                        {formatINR(p.price)} {p.old && <em>{formatINR(p.old)}</em>}
                      </span>
                      <button
                        type="button"
                        className="t-btn t-btn--p t-btn--sm"
                        onClick={() => add(p.id)}
                        aria-label={`Add ${p.name} to cart`}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Slide-out Cart Drawer */}
      <div className={`bz-drawer-mask ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        className={`bz-drawer ${open ? 'is-open' : ''}`}
        aria-label="Shopping cart"
        aria-modal="true"
        role="dialog"
      >
        <div className="bz-drawer__head">
          <div>
            <h3>Your Bag</h3>
            <small>
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </small>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="bz-drawer__close"
            onClick={() => setOpen(false)}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {checkedOut ? (
          <div className="bz-drawer__empty">
            <CheckCircle2 size={44} className="t-success-icon" />
            <h3>Order Placed! (#NV-2026)</h3>
            <p>Your UPI express order for {formatINR(subtotal)} is confirmed for 24-hour dispatch.</p>
            <button type="button" className="t-btn t-btn--p t-btn--sm" onClick={() => setOpen(false)}>
              Continue Shopping
            </button>
          </div>
        ) : totalCount === 0 ? (
          <div className="bz-drawer__empty">
            <ShoppingBag size={42} strokeWidth={1.4} />
            <p>Your shopping bag is empty.</p>
            <button type="button" className="t-btn t-btn--p t-btn--sm" onClick={() => setOpen(false)}>
              Explore Drops
            </button>
          </div>
        ) : (
          <>
            <div className="bz-drawer__list">
              {Object.entries(cart).map(([id, qty]) => {
                const p = products.find((x) => x.id === Number(id))
                if (!p) return null
                const Icon = p.icon
                return (
                  <div key={id} className="bz-item">
                    <div className={`bz-item__thumb t-art t-art--${p.art}`}>
                      <Icon size={20} />
                    </div>
                    <div className="bz-item__info">
                      <strong>{p.name}</strong>
                      <span className="bz-price">{formatINR(p.price)}</span>
                    </div>
                    <div className="bz-item__qty">
                      <button type="button" onClick={() => dec(p.id)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => inc(p.id)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="bz-drawer__foot">
              <div className="bz-drawer__sub">
                <span>Subtotal (Incl. GST)</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
              <small>Free express metro shipping unlocked.</small>
              <button
                type="button"
                className="t-btn t-btn--p"
                style={{ width: '100%', marginTop: '10px' }}
                onClick={() => setCheckedOut(true)}
              >
                Checkout via UPI · {formatINR(subtotal)}
              </button>
            </div>
          </>
        )}
      </aside>

      <TplAbout
        id="about"
        eyebrow="Our Story"
        title="Building India's Most Loved D2C Shopping Experience"
        lead="NovaStore was founded in 2020 by former Amazon and Flipkart product managers who saw a gap: Indian consumers wanted curated, quality products with the trust of a brand — not an endless marketplace. We launched with 12 SKUs; today we carry 1,200+ products across 8 categories and ship 15,000+ orders every day."
        image="/tpl-bg/ecommerce.jpg"
        secondaryImage="/tpl-bg/ecom_2.jpg"
        badgeTitle="4.8★"
        badgeSub="Average product rating"
        points={[
          'Every NovaStore product passes a 32-point quality inspection before it reaches our warehouse',
          '100% genuine products — we source directly from manufacturers and authorised brand distributors',
          'Carbon-neutral shipping: partnership with Shiprocket Green for offset last-mile delivery',
          'No-questions-asked 30-day returns with instant refunds to UPI or bank within 24 hours',
        ]}
        metrics={[
          ['1200+', 'Products'],
          ['15K+', 'Orders/Day'],
          ['4.8★', 'Avg Rating'],
          ['98%', 'Delivery Rate'],
        ]}
        ctaLabel="Shop Now"
      />

      <TplTestimonials
        eyebrow="Customer Reviews"
        title="Loved by 5 Lakh+ Shoppers"
        sub="From tech enthusiasts to home makers and fitness lovers — here is what NovaStore customers say about their experience."
        items={[
          {
            name: 'Aakash Verma',
            role: 'Tech Buyer · Delhi NCR',
            tag: 'Electronics',
            quote: 'Ordered a laptop stand and wireless keyboard combo. Arrived next-day, packaging was premium, and both products are genuinely high quality. Much better than similar items on Amazon.',
          },
          {
            name: 'Priya Kapoor',
            role: 'Fashion Shopper · Bengaluru',
            tag: 'Fashion & Lifestyle',
            quote: 'The sustainable cotton kurta set I ordered was even better than the photos. Sizing was accurate — finally! Returns process was instant when I wanted to exchange for a different colour. 10/10.',
          },
          {
            name: 'Rohit Nair',
            role: 'Fitness Enthusiast · Mumbai',
            tag: 'Sports & Fitness',
            quote: 'Resistance band set and yoga mat are both exceptional. The mat has actual grip (not like those cheap ones that slide), and it came with a carry strap and cleaning spray. Great value.',
          },
          {
            name: 'Sunita Mehta',
            role: 'Home Decorator · Pune',
            tag: 'Home & Living',
            quote: 'Ordered 6 items for my new flat — all arrived within 2 days, everything was exactly as described, and the clay pot set was beautifully packaged in a gift-ready box. NovaStore is now my go-to.',
          },
          {
            name: 'Kabir Singh',
            role: 'Parent · Jaipur',
            tag: 'Kids & Toys',
            quote: 'The STEM robotics kit for my 8-year-old kept him busy for an entire weekend. Quality rivals international brands at half the price. Already ordered the 3D printing pen kit as well.',
          },
          {
            name: 'Meera Krishnan',
            role: 'Beauty Enthusiast · Chennai',
            tag: 'Beauty & Wellness',
            quote: 'The Korean skincare set I ordered was 100% authentic — unlike some marketplace sellers. NovaStore gives me the confidence I am getting the real thing. Fast shipping and lovely packaging too.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Shopping Help"
        title="Your Questions Answered"
        sub="Everything about ordering, delivery, returns, and product authenticity at NovaStore."
        items={[
          { q: 'Are all products on NovaStore 100% genuine?', a: 'Yes. We source directly from manufacturers, authorised brand distributors, and import directly from verified overseas suppliers. Every product undergoes a 32-point quality inspection before entering our warehouse. We have zero tolerance for counterfeit or grey-market products.' },
          { q: 'What are the delivery timelines?', a: 'Metro cities (Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Pune): Next-day delivery for orders placed before 2 PM. Tier-2 cities: 2–3 business days. Rest of India: 3–5 business days. Express 4-hour delivery is available in select pin codes via our NovaStore Now service.' },
          { q: 'What is your return and refund policy?', a: 'We offer 30-day no-questions-asked returns for all products (except personalised, perishable, and intimate wear items). Once we receive the return at our warehouse, refunds are processed within 24 hours to your original payment method or as NovaStore credits (instant).' },
          { q: 'Can I track my order in real-time?', a: 'Yes. After order confirmation you receive an SMS and email with a live tracking link. The NovaStore app shows real-time delivery agent location for metro deliveries. You can also reschedule delivery up to 2 hours before the scheduled slot from the app.' },
          { q: 'Are there any additional charges on UPI or card payments?', a: 'No. We charge 0% payment processing surcharge on all payment methods including UPI, credit cards, debit cards, and net banking. EMI is available on orders above ₹3,000 on select bank credit cards at 0% interest for 3 months.' },
          { q: 'Do you offer bulk or corporate gifting?', a: 'Yes! Our Corporate Gifting team handles orders of 50+ units with custom branding, branded packaging inserts, personalised messages, and direct-to-recipient multi-location shipping. Minimum order ₹25,000. Email b2b@novastore.in for a custom quote within 4 hours.' },
        ]}
      />

      <TplContact
        eyebrow="Customer Care"
        title="We Are Here to Help"
        sub="For order issues, return requests, product queries, or business enquiries — our team responds within 2 hours."
        phone="+91 (800) 668-2786"
        email="care@novastore.in"
        address="NovaStore Retail Pvt Ltd, 6th Floor, WeWork Chromium, Powai, Mumbai 400076"
        hours="Mon – Sun · 09:00 AM – 10:00 PM IST"
        topics={['Order Support', 'Return Request', 'Product Query', 'Corporate Gifting']}
        ctaLabel="Contact Support"
      />

      <TplFooter
        brand="NovaStore D2C"
        blurb="Modern Indian direct-to-consumer retail engineered for high conversion, UPI payments, and fast pan-India shipping."
        cols={[
          { title: 'Shop', items: ['Electronics', 'Fashion', 'Home Living', 'Accessories'] },
          { title: 'Support', items: ['Track Order', 'Express Delivery', '30-Day Returns', 'Warranty'] },
          { title: 'Brand', items: ['About NovaStore', 'Sustainability', 'B2B Gifting', 'Stores'] },
        ]}
        note="© 2026 NovaStore D2C Retail Pvt. Ltd. All rights reserved."
      />
    </div>
  )
}
