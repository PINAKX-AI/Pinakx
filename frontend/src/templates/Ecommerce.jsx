import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Backpack,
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
  Star,
  Truck,
  Watch,
  X,
} from 'lucide-react'
import { Head, TplFooter, TplNav } from './parts.jsx'

const products = [
  {
    id: 1,
    name: 'Aero Wireless ANC Headphones',
    price: 129,
    old: 169,
    icon: Headphones,
    art: 'a',
    rating: 4.8,
    tag: 'Best seller',
  },
  { id: 2, name: 'Chrono OLED Smart Watch', price: 199, icon: Watch, art: 'b', rating: 4.7 },
  { id: 3, name: 'Trail Pro Running Shoes', price: 89, old: 119, icon: Footprints, art: 'c', rating: 4.6, tag: '-25%' },
  { id: 4, name: 'Urban Commuter Waterproof Backpack', price: 74, icon: Backpack, art: 'd', rating: 4.9 },
  { id: 5, name: 'Organic Supima Cotton Tee', price: 29, icon: Shirt, art: 'e', rating: 4.5 },
  { id: 6, name: 'Sunset Aviator Polarised Glasses', price: 59, icon: Glasses, art: 'a', rating: 4.4, tag: 'New' },
  { id: 7, name: 'Minimalist Arc Desk Lamp', price: 49, icon: Lamp, art: 'b', rating: 4.7 },
  { id: 8, name: 'Artisan Ceramic Pour-Over Coffee Set', price: 39, icon: Coffee, art: 'c', rating: 4.8 },
]

const cats = [
  { name: 'Electronics', count: 124, icon: Headphones },
  { name: 'Fashion', count: 312, icon: Shirt },
  { name: 'Home & Living', count: 86, icon: Lamp },
  { name: 'Accessories', count: 148, icon: Glasses },
]

export default function Ecommerce() {
  const [cart, setCart] = useState({})
  const [wish, setWish] = useState({})
  const [open, setOpen] = useState(false)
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

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0)
  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find((x) => x.id === Number(id))
    return sum + (p ? p.price * qty : 0)
  }, 0)

  const add = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))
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
          <span>Free express delivery on orders over ₹999 · 30-day hassle-free returns</span>
          <span className="bz-banner__promo">Use code SPRING25 for 15% off</span>
        </div>
      </div>

      <TplNav
        brand="NovaStore Commerce"
        links={['Shop', 'Categories', 'Deals', 'New Arrivals', 'About', 'Contact']}
        extra={
          <div className="bz-nav-acts">
            <button
              ref={cartBtnRef}
              className="bz-nav-cart"
              onClick={() => setOpen(true)}
              aria-label={`Open shopping cart with ${totalCount} items`}
            >
              <ShoppingBag size={18} />
              <span>Cart</span>
              {totalCount > 0 && <span className="bz-nav-cart__badge">{totalCount}</span>}
            </button>
          </div>
        }
      />

      <section className="bz-hero">
        <div className="t-wrap bz-hero__grid">
          <div className="bz-hero__copy">
            <span className="t-eyebrow">Spring Collection 2026</span>
            <h1 className="t-h1">
              Curated essentials for <em>everyday life</em>.
            </h1>
            <p className="t-lead">
              Precision design meets sustainable materials. Explore handpicked tech, apparel, and lifestyle goods built
              to last.
            </p>
            <div className="bz-hero__actions">
              <a href="#shop" className="t-btn t-btn--p">
                Shop the drop <ArrowRight size={16} />
              </a>
              <a href="#cats" className="t-btn t-btn--outline">
                Browse categories
              </a>
            </div>
            <div className="bz-hero__perks">
              <div>
                <Truck size={17} />
                <span>Fast & free shipping</span>
              </div>
              <div>
                <RotateCcw size={17} />
                <span>30-day returns</span>
              </div>
              <div>
                <ShieldCheck size={17} />
                <span>2-year warranty</span>
              </div>
            </div>
          </div>

          <div className="bz-hero__feature">
            <div className="bz-hero__art t-art t-art--a" aria-hidden="true" />
            <div className="bz-hero__card">
              <span className="bz-tag">Featured drop</span>
              <h3>Aero Wireless ANC</h3>
              <p>Studio-quality sound with 40h battery life and pure adaptive active noise cancellation.</p>
              <div className="bz-hero__row">
                <span className="bz-price">
                  ₹9,999 <em>₹12,999</em>
                </span>
                <button className="t-btn t-btn--p t-btn--sm" onClick={() => add(1)}>
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="t-sec t-sec--alt" id="cats">
        <div className="t-wrap">
          <Head center eyebrow="Categories" title="Shop by category" sub="Find exactly what you are looking for." />
          <div className="bz-cats">
            {cats.map((c) => {
              const Icon = c.icon
              return (
                <a key={c.name} href="#shop" className="bz-cat">
                  <span className="bz-cat__icon">
                    <Icon size={24} />
                  </span>
                  <div>
                    <strong>{c.name}</strong>
                    <small>{c.count} items</small>
                  </div>
                  <ArrowRight size={16} className="bz-cat__arrow" />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="t-sec" id="shop">
        <div className="t-wrap">
          <div className="bz-shop-head">
            <Head eyebrow="Trending now" title="Popular picks" sub="Customer favourites, updated daily." />
            <div className="bz-search">
              <Search size={16} />
              <input type="text" placeholder="Search products..." aria-label="Search products" readOnly value="" />
            </div>
          </div>

          <div className="bz-grid">
            {products.map((p) => {
              const Icon = p.icon
              const isWish = !!wish[p.id]
              return (
                <div key={p.id} className="bz-card">
                  <div className={`bz-card__thumb t-art t-art--${p.art}`}>
                    <Icon size={44} className="bz-card__icon" />
                    {p.tag && <span className="bz-tag">{p.tag}</span>}
                    <button
                      className={`bz-card__wish ${isWish ? 'is-active' : ''}`}
                      onClick={() => toggleWish(p.id)}
                      aria-label={isWish ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart size={16} fill={isWish ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="bz-card__body">
                    <div className="bz-card__rating">
                      <Star size={13} fill="currentColor" /> {p.rating}
                    </div>
                    <h3>{p.name}</h3>
                    <div className="bz-card__foot">
                      <span className="bz-price">
                        ${p.price} {p.old && <em>${p.old}</em>}
                      </span>
                      <button
                        className="t-btn t-btn--p t-btn--sm"
                        onClick={() => add(p.id)}
                        aria-label={`Add ${p.name} to cart`}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      <div className={`bz-drawer-mask ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        className={`bz-drawer ${open ? 'is-open' : ''}`}
        aria-label="Shopping cart"
        aria-modal="true"
        role="dialog"
      >
        <div className="bz-drawer__head">
          <div>
            <h3>Your Cart</h3>
            <small>
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </small>
          </div>
          <button ref={closeRef} className="bz-drawer__close" onClick={() => setOpen(false)} aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        {totalCount === 0 ? (
          <div className="bz-drawer__empty">
            <ShoppingBag size={42} strokeWidth={1.4} />
            <p>Your cart is empty.</p>
            <button className="t-btn t-btn--p t-btn--sm" onClick={() => setOpen(false)}>
              Start shopping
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
                      <span className="bz-price">${p.price}</span>
                    </div>
                    <div className="bz-item__qty">
                      <button onClick={() => dec(p.id)} aria-label="Decrease quantity">
                        -
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => inc(p.id)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="bz-drawer__foot">
              <div className="bz-drawer__sub">
                <span>Subtotal</span>
                <strong>${subtotal}</strong>
              </div>
              <small>Taxes and shipping calculated at checkout.</small>
              <button
                className="t-btn t-btn--p"
                style={{ width: '100%', marginTop: '10px' }}
                onClick={() => alert(`Ready to checkout: $${subtotal}`)}
              >
                Checkout · ${subtotal}
              </button>
            </div>
          </>
        )}
      </aside>

      <TplFooter
        brand="NovaStore Commerce"
        blurb="Modern digital retail engineered for high conversion, global payments, and instant fulfillment."
        cols={[
          { title: 'Shop', items: ['All Products', 'Electronics', 'Fashion', 'Home Living', 'New Drops'] },
          { title: 'Support', items: ['Order Tracking', 'Shipping & Delivery', 'Returns & Exchanges', 'Help Desk'] },
          { title: 'Company', items: ['About NovaStore', 'Sustainability', 'Wholesale B2B', 'Careers'] },
        ]}
        note="© 2026 NovaStore Commerce Ltd. All rights reserved."
      />
    </div>
  )
}
