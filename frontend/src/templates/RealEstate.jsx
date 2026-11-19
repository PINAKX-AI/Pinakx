import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  HardHat,
  Home,
  MapPin,
  PencilRuler,
  Search,
  ShieldCheck,
  Trees,
  X,
} from 'lucide-react'
import { Head, TplFooter, TplNav } from './parts.jsx'

const properties = [
  {
    id: 1,
    name: 'Skyline Bayview Residences',
    type: 'Residential',
    place: 'Worli, Mumbai',
    price: 'From ₹4.8 Cr',
    status: 'Ready to Move',
    art: 'a',
    meta: '3, 4 & 5 BHK · Sea-Facing Balconies · 48 Floors',
    units: 'Limited 14 Units Left',
  },
  {
    id: 2,
    name: 'CyberOne Sustainable Tech Park',
    type: 'Commercial',
    place: 'BKC, Mumbai',
    price: '₹28,000 / sq. ft.',
    status: 'Ongoing',
    art: 'b',
    meta: '1.4M sq. ft. Grade-A LEED Platinum Corporate Towers',
    units: 'Custom Floor Plates Available',
  },
  {
    id: 3,
    name: 'The Palm Estate Luxury Villas',
    type: 'Villas',
    place: 'Lonavala Hills',
    price: 'From ₹2.9 Cr',
    status: 'Under Construction',
    art: 'c',
    meta: 'Private Gated Community · Personal Pools · 120 Villas',
    units: 'Phase 1 Almost Sold Out',
  },
  {
    id: 4,
    name: 'Horizon Heights Urban Living',
    type: 'Residential',
    place: 'Baner, Pune',
    price: 'From ₹88 Lakh',
    status: 'Ready to Move',
    art: 'd',
    meta: '2 & 3 BHK Smart Homes · Rooftop Clubhouse · 32 Floors',
    units: 'Special Festive Offers',
  },
  {
    id: 5,
    name: 'Metro Galleria High-Street',
    type: 'Commercial',
    place: 'Thane West',
    price: 'From ₹1.4 Cr',
    status: 'Ongoing',
    art: 'e',
    meta: 'Luxury Retail, Dining & Multiplex Anchor Hub',
    units: 'Anchor Stores Open for Booking',
  },
  {
    id: 6,
    name: 'Emerald Woods Eco Residences',
    type: 'Residential',
    place: 'Whitefield, Bangalore',
    price: 'From ₹1.2 Cr',
    status: 'Upcoming',
    art: 'a',
    meta: '80% Open Green Space · Organic Gardens · 3 BHK',
    units: 'Pre-Launch Registrations Open',
  },
]

const why = [
  { icon: ShieldCheck, title: '100% RERA Registered', text: 'Transparent approvals, clear titles, and escrow-backed delivery.' },
  { icon: HardHat, title: 'Structural Perfection', text: 'Earthquake-resistant M-60 grade concrete and precision seismic design.' },
  { icon: PencilRuler, title: 'Award-Winning Architecture', text: 'Designed by globally acclaimed master planners and landscapers.' },
  { icon: Trees, title: 'IGBC Green Certified', text: 'Rainwater harvesting, solar power generation, and 60%+ green spaces.' },
]

export default function RealEstate() {
  const [filter, setFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalSuccess, setModalSuccess] = useState(false)
  const [selectedProp, setSelectedProp] = useState('Skyline Bayview Residences')

  const shown = filter === 'All' ? properties : properties.filter((p) => p.type === filter)

  const handleVisit = (name) => {
    if (name) setSelectedProp(name)
    setModalOpen(true)
    setModalSuccess(false)
  }

  const submitVisit = (e) => {
    e.preventDefault()
    setModalSuccess(true)
  }

  return (
    <div className="re" id="top">
      {/* Top Banner */}
      <div className="re-top-banner">
        <div className="t-wrap re-top-banner__in">
          <span>
            <Building2 size={14} /> Celebrating <strong>25 Years of Real Estate Excellence</strong> · 45+ Landmark
            Developments Delivered
          </span>
          <span className="re-top-rera">
            <ShieldCheck size={13} /> 100% RERA Registered
          </span>
        </div>
      </div>

      <TplNav
        brand="Skyline Estates"
        links={['Home', 'Properties', 'Developments', 'Amenities', 'Virtual Tour', 'Contact']}
        cta="Schedule Site Visit"
        extra={
          <button className="t-btn t-btn--outline t-btn--sm re-nav-btn" onClick={() => handleVisit()}>
            <CalendarCheck size={14} /> Book Visit
          </button>
        }
      />

      {/* Hero */}
      <section className="re-hero">
        <div className="t-wrap re-hero__in">
          <span className="t-eyebrow">Luxury Residences · Commercial Towers · Private Villas</span>
          <h1 className="t-h1">
            Architectural masterpieces crafted for <em>modern living</em>.
          </h1>
          <p className="t-lead">
            Discover landmark luxury homes, Grade-A commercial tech parks, and private hill-country estates across
            India's most coveted destinations.
          </p>

          {/* Quick Property Search */}
          <form className="re-search-bar" onSubmit={(e) => { e.preventDefault(); handleVisit(); }}>
            <label>
              <Home size={16} />
              <select defaultValue="Residential">
                <option>Residential Apartments</option>
                <option>Luxury Villas</option>
                <option>Commercial Offices</option>
                <option>Retail Spaces</option>
              </select>
            </label>
            <label>
              <MapPin size={16} />
              <select defaultValue="Mumbai">
                <option>Mumbai (Worli / BKC)</option>
                <option>Pune (Baner / Koregaon)</option>
                <option>Bangalore (Whitefield)</option>
                <option>Lonavala Hills</option>
              </select>
            </label>
            <label>
              <Building2 size={16} />
              <select defaultValue="Any budget">
                <option>Any Budget</option>
                <option>₹80L – ₹1.5 Cr</option>
                <option>₹1.5 Cr – ₹4 Cr</option>
                <option>₹4 Cr+</option>
              </select>
            </label>
            <button type="submit" className="t-btn t-btn--p re-search-btn">
              <Search size={16} /> Explore Properties
            </button>
          </form>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section className="re-stats">
        <div className="t-wrap re-stats__grid">
          {[
            ['25+', 'Years of Heritage', 'Unbroken track record of on-time handover'],
            ['45', 'Landmark Projects', 'Across Mumbai, Pune & Bangalore'],
            ['6,500+', 'Happy Families', 'Living in premium communities'],
            ['15M', 'Sq. Ft. Delivered', 'Residential & commercial combined'],
          ].map(([n, l, sub]) => (
            <div key={l} className="re-stat-box">
              <strong>{n}</strong>
              <span>{l}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Properties Filter & Grid */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <div className="re-filter-row">
            <Head
              eyebrow="Signature Portfolio"
              title="Featured Developments"
              sub="Explore our ongoing and ready-to-move-in luxury residential and commercial properties."
            />
            <div className="re-chips" role="tablist">
              {['All', 'Residential', 'Commercial', 'Villas'].map((tab) => (
                <button
                  key={tab}
                  className={`re-chip ${filter === tab ? 'on' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="re-grid">
            {shown.map((p) => (
              <div key={p.id} className="re-card">
                <div className={`re-card__art re-card__art--${p.art}`}>
                  <span className="re-card__status">{p.status}</span>
                  <span className="re-card__price">{p.price}</span>
                </div>
                <div className="re-card__body">
                  <div className="re-card__loc">
                    <MapPin size={13} /> {p.place}
                  </div>
                  <h3>{p.name}</h3>
                  <p className="re-card__meta">{p.meta}</p>
                  <div className="re-card__footer">
                    <small>{p.units}</small>
                    <button className="t-btn t-btn--p t-btn--sm" onClick={() => handleVisit(p.name)}>
                      Book Visit <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars of Trust */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Why Skyline Estates"
            title="Setting the Benchmark in Real Estate"
            sub="From foundation engineering to master-planned amenities, every detail is crafted for timeless value."
          />
          <div className="re-why-grid">
            {why.map((w) => {
              const Icon = w.icon
              return (
                <div key={w.title} className="re-why-card">
                  <span className="re-why-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Visit Modal */}
      {modalOpen && (
        <div className="re-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="re-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="re-modal-header">
              <div>
                <h3>Schedule a VIP Site Visit</h3>
                <small>Private guided tour of {selectedProp}</small>
              </div>
              <button className="re-close-btn" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {modalSuccess ? (
              <div className="re-modal-success">
                <CheckCircle2 size={48} className="re-success-icon" />
                <h4>Site Visit Scheduled!</h4>
                <p>
                  Your private tour for <strong>{selectedProp}</strong> has been confirmed. Our relationship manager
                  will call to coordinate your chauffeur pickup and brochure delivery.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setModalOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitVisit} className="re-form">
                <label>
                  <span>Full Name</span>
                  <input type="text" placeholder="e.g. Vikram Malhotra" defaultValue="Vikram Malhotra" required />
                </label>
                <div className="re-form__row">
                  <label>
                    <span>Phone Number</span>
                    <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98200 45678" required />
                  </label>
                  <label>
                    <span>Preferred Date</span>
                    <input type="date" defaultValue="2026-11-22" required />
                  </label>
                </div>
                <label>
                  <span>Property of Interest</span>
                  <select value={selectedProp} onChange={(e) => setSelectedProp(e.target.value)}>
                    {properties.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.place})
                      </option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '12px' }}>
                  Confirm Site Visit & Get E-Brochure
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplFooter
        brand="Skyline Estates"
        blurb="Pioneering landmark residential communities and Grade-A commercial developments that redefine modern urban living."
        cols={[
          { title: 'Properties', items: ['Residential Towers', 'Commercial Parks', 'Luxury Hillside Villas', 'Retail Hubs'] },
          { title: 'Buyer Services', items: ['Home Loan Assistance', 'Virtual 3D Tours', 'RERA Compliance', 'Site Visits'] },
          { title: 'Company', items: ['About Us', 'Sustainability', 'Investor Relations', 'Contact Desk'] },
        ]}
        note="© 2026 Skyline Estates & Infrastructure Ltd. All rights reserved."
      />
    </div>
  )
}
