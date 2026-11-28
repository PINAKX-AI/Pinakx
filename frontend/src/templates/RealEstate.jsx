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
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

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
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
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
          <button type="button" className="t-btn t-btn--o t-btn--sm re-nav-btn" onClick={() => handleVisit()}>
            <CalendarCheck size={14} /> Book Visit
          </button>
        }
      />

      {/* Architectural Twilight Hero */}
      <section className="re-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/realestate.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap re-hero__in">
          <span className="t-eyebrow">
            {customizer?.customData?.heroEyebrow || 'Luxury Residences · Commercial Towers · Private Villas'}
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
              <>Architectural masterpieces crafted for <em>modern living</em>.</>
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
              'Discover landmark luxury homes, Grade-A commercial tech parks, and private hill-country estates across India\'s most coveted destinations.'}
          </p>

          {/* Quick Property Search */}
          <form className="re-search-bar t-glass t-glow-border" onSubmit={(e) => { e.preventDefault(); handleVisit(); }}>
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

      <TplAbout
        id="about"
        eyebrow="Our Legacy"
        title="Two Decades of Building Landmark Destinations"
        lead="Skyline Estates was founded in 2003 by a team of civil engineers and urban planners who believed that great architecture should not be a luxury — it should be the standard. From our first 48-unit Thane residential project to today's 3.2 million sq.ft. annual delivery pipeline, our commitment to quality and RERA transparency remains unchanged."
        image="/tpl-bg/realestate.jpg"
        secondaryImage="/tpl-bg/re_2.jpg"
        badgeTitle="₹8,400 Cr+"
        badgeSub="Projects Delivered"
        points={[
          'Every project 100% RERA registered — compliance certificates published on project pages',
          'ISO 9001 certified construction quality management with third-party structural audits',
          'Green building commitment: 60% of portfolio holds IGBC Gold or LEED Platinum certification',
          'Zero-delay delivery record: 94% of projects handed over on or before committed date',
        ]}
        metrics={[
          ['18K+', 'Happy Families'],
          ['24', 'Projects Delivered'],
          ['94%', 'On-Time Delivery'],
          ['100%', 'RERA Compliant'],
        ]}
        ctaLabel="Schedule Site Visit"
      />

      <TplTestimonials
        eyebrow="Homeowner Stories"
        title="Families Who Found Their Dream Home"
        sub="From first-time homebuyers to seasoned investors — thousands of families have trusted Skyline Estates with their most important purchase."
        items={[
          {
            name: 'Vikram & Deepa Malhotra',
            role: 'Homeowners · Skyline Bayview, Worli',
            tag: 'Luxury Residential',
            quote: 'The 38th floor sea-facing view from our apartment takes our breath away every single morning. Skyline\'s attention to detail — from marble lobbies to smart home automation — is impeccable.',
          },
          {
            name: 'Arun Kumar',
            role: 'Real Estate Investor · Delhi & Mumbai',
            tag: 'Portfolio Investor',
            quote: 'I have invested in 4 Skyline projects over 8 years. Every single one was delivered on time, construction quality is top-notch, and capital appreciation has averaged 14% annually. Zero concerns.',
          },
          {
            name: 'Priya Joshi',
            role: 'First-Time Homebuyer · Navi Mumbai',
            tag: 'First Home',
            quote: 'As a first-time buyer, the Skyline team guided me through every step — home loan tie-ups, RERA documentation, interior selection. I never felt lost. Got the keys exactly on the promised date!',
          },
          {
            name: 'TechNova Solutions',
            role: 'Corporate Office Tenant · BKC Tech Park',
            tag: 'Commercial Space',
            quote: 'CyberOne Tech Park has the best Grade-A office infrastructure in Mumbai BKC. LEED Platinum building, superb property management, and location that our talent loves. Absolutely recommend.',
          },
          {
            name: 'Suresh & Kamla Iyer',
            role: 'Retired Couple · Palm Estate, Lonavala',
            tag: 'Villa Community',
            quote: 'Our Palm Estate villa is our retirement dream realised. The gated community, club house facilities, and the fact that the entire project was handed over 2 months early — Skyline truly delivers.',
          },
          {
            name: 'Rohit Chaudhary',
            role: 'NRI Investor · London / Pune',
            tag: 'NRI Investment',
            quote: 'Managing a property purchase from London sounds daunting. Skyline\'s NRI desk handled everything — documentation, power of attorney, registration, and even interior fit-out. Absolutely seamless experience.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Buyer FAQs"
        title="Common Questions Before You Invest"
        sub="Everything you need to know about RERA compliance, home loans, booking process, and property possession."
        items={[
          { q: 'Are all Skyline projects RERA registered?', a: 'Yes. 100% of our projects under construction are registered with the respective state RERA authorities. RERA registration numbers, approved plans, and quarterly construction progress reports are publicly available on each project page and the MahaRERA/UP-RERA portals.' },
          { q: 'What home loan banks and NBFCs do you work with?', a: 'We have approved project tie-ups with SBI, HDFC Bank, ICICI Bank, Axis Bank, PNB Housing Finance, and LIC Housing Finance. Our on-site loan desk facilitates pre-approved loans in 48 hours for eligible buyers. We also assist with NRI home loans.' },
          { q: 'What are the payment plan options?', a: 'We offer three plans: (1) Construction-linked plan aligned to project milestones. (2) Down Payment Plan (20% upfront, balance on possession) with a 3–5% discount. (3) Flexi Plan for under-construction projects via home loan EMIs. Subvention plans for select projects allow EMI to begin post-possession.' },
          { q: 'How is possession quality ensured?', a: 'Every unit undergoes a 48-point pre-handover quality checklist, structural engineering sign-off, and an independent snagging inspection. Buyers are given a 90-day defect liability period after possession during which all reported issues are rectified at no cost.' },
          { q: 'Can I do a virtual or physical site visit before booking?', a: 'Yes. Physical site visits are available 7 days a week (10 AM – 6 PM). Virtual 3D walkthroughs and drone site videos are available on each project page. For NRI and outstation buyers, our team conducts personalised video-call site tours with live Q&A.' },
          { q: 'What amenities are typically included?', a: 'Our residential towers include Olympic-size pools, fully equipped gymnasium, co-working spaces, landscaped sky decks, children\'s play zones, smart EV charging bays, and 24/7 security with facial recognition access. Amenities vary by project — full list is available on each project page.' },
          { q: 'What are the annual maintenance charges?', a: 'Maintenance is managed by a Residents\' Welfare Association (RWA) post-possession. Typical charges range from ₹3–8/sq.ft./month depending on project amenities. The first 12 months of maintenance are covered by Skyline Estates at no charge to the buyer.' },
        ]}
      />

      <TplContact
        eyebrow="Invest with Skyline"
        title="Find Your Perfect Property"
        sub="Speak with our property advisors for site visit bookings, pricing, home loan assistance, and NRI investment guidance."
        phone="+91 (800) 759-5463"
        email="invest@skylineestates.in"
        address="Skyline Estates Corporate Office, 22nd Floor, One BKC, Bandra Kurla Complex, Mumbai 400051"
        hours="Mon – Sun · 10:00 AM – 07:00 PM IST"
        topics={['Schedule Site Visit', 'Price & Payment Plan', 'NRI Investment', 'Commercial Enquiry']}
        ctaLabel="Book Site Visit"
      />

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
