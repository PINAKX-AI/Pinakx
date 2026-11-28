import { useState } from 'react'
import {
  ArrowRight,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Mountain,
  Palmtree,
  Plane,
  Search,
  Shield,
  Star,
  Sun,
  Users,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const destinations = [
  {
    id: 1,
    name: 'Manali & Solang Alpine Escape',
    category: 'Hill Stations',
    place: 'Manali, Himachal Pradesh',
    price: '₹18,500',
    duration: '5 Days / 4 Nights',
    rating: '4.9',
    tag: 'Snow & Valleys',
    art: 'a',
    icon: Mountain,
    meta: 'Atal Tunnel · Solang Valley · Old Manali Cafés · Boutique Pine Chalets',
    highlights: 'Includes Volvo/Flight Transfers & Breakfast',
  },
  {
    id: 2,
    name: 'Goa Sun-Kissed Coastal Retreat',
    category: 'Beaches',
    place: 'North & South Goa',
    price: '₹14,999',
    duration: '4 Days / 3 Nights',
    rating: '4.8',
    tag: 'Beachfront Stay',
    art: 'b',
    icon: Palmtree,
    meta: 'Palolem Cove · Fontainhas Heritage Walk · Sunset Catamaran Cruise',
    highlights: 'Private Beach Resort & Airport Pickup',
  },
  {
    id: 3,
    name: 'Jaipur Royal Heritage Trail',
    category: 'Heritage',
    place: 'Jaipur, Rajasthan',
    price: '₹21,000',
    duration: '4 Days / 3 Nights',
    rating: '4.9',
    tag: 'Palace Stay',
    art: 'c',
    icon: Camera,
    meta: 'Amber Fort · Hawa Mahal · City Palace · Chokhi Dhani Cultural Evening',
    highlights: 'Heritage Haveli Stay & Private Chauffeur',
  },
  {
    id: 4,
    name: 'Rishikesh Ganga Serenity & Yoga',
    category: 'Spiritual',
    place: 'Rishikesh, Uttarakhand',
    price: '₹12,500',
    duration: '3 Days / 2 Nights',
    rating: '4.9',
    tag: 'Soulful Retreat',
    art: 'd',
    icon: Sun,
    meta: 'Triveni Ghat Ganga Aarti · Ashram Sunrise Yoga · Beatles Ashram Trail',
    highlights: 'Riverside Eco-Resort & Guided Meditation',
  },
  {
    id: 5,
    name: 'Kerala Backwaters & Munnar Mist',
    category: 'Beaches',
    place: 'Alleppey & Munnar, Kerala',
    price: '₹24,500',
    duration: '6 Days / 5 Nights',
    rating: '5.0',
    tag: 'Houseboat & Tea Hills',
    art: 'e',
    icon: Palmtree,
    meta: 'Luxury Alleppey Houseboat · Munnar Tea Estates · Kovalam Sunset Shore',
    highlights: 'All Meals on Houseboat & Spice Plantation Tour',
  },
  {
    id: 6,
    name: 'Ladakh High-Pass Expedition',
    category: 'Adventure',
    place: 'Leh, Nubra & Pangong, Ladakh',
    price: '₹32,900',
    duration: '7 Days / 6 Nights',
    rating: '4.9',
    tag: 'Himalayan Thrill',
    art: 'a',
    icon: Mountain,
    meta: 'Khardung La Pass · Pangong Tso Lake · Nubra Sand Dunes · Hemis Monastery',
    highlights: '4x4 Expedition SUV, Oxygen Support & Permits',
  },
]

const categories = ['All', 'Hill Stations', 'Beaches', 'Heritage', 'Adventure', 'Spiritual']

const whyUs = [
  {
    icon: Shield,
    title: '100% Verified Stays & Safe Transit',
    text: 'Handpicked boutique resorts, sanitized private cabs, and transparent pricing with zero hidden fees.',
  },
  {
    icon: Compass,
    title: 'Curated Local Experiences',
    text: 'Go beyond tourist checklists with certified regional storytellers, hidden trails, and authentic cuisine.',
  },
  {
    icon: Clock,
    title: '24/7 On-Trip Travel Concierge',
    text: 'Dedicated WhatsApp and call support throughout your journey for instant itinerary tweaks or assistance.',
  },
  {
    icon: Users,
    title: 'Tailored Solo, Family & Group Trips',
    text: 'Flexible departures built around your pace—whether a romantic honeymoon, family holiday, or squad trek.',
  },
]

export default function Travel() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [filter, setFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalSuccess, setModalSuccess] = useState(false)
  const [selectedDest, setSelectedDest] = useState('Manali & Solang Alpine Escape')

  const shown = filter === 'All' ? destinations : destinations.filter((d) => d.category === filter)

  const openInquiry = (destName) => {
    if (destName) setSelectedDest(destName)
    setModalOpen(true)
    setModalSuccess(false)
  }

  const submitInquiry = (e) => {
    e.preventDefault()
    setModalSuccess(true)
  }

  return (
    <div className="tv" id="top">
      {/* Top Banner */}
      <div className="tv-banner">
        <div className="t-wrap tv-banner__in">
          <span className="tv-banner__msg">
            <Plane size={14} /> <strong>Winter Special Offers:</strong> Flat 20% Off on Snow Escapes, Kerala Houseboats
            &amp; Rajasthan Palaces
          </span>
          <span className="tv-banner__badge">
            <Shield size={13} /> Zero Booking Fee · Flexible Rescheduling
          </span>
        </div>
      </div>

      <TplNav
        brand="WanderIndia Travels"
        links={['Home', 'Destinations', 'Packages', 'Experiences', 'Reviews', 'Contact']}
        cta="Plan My Trip"
        extra={
          <button
            type="button"
            className="t-btn t-btn--o t-btn--sm tv-nav-btn"
            onClick={() => openInquiry()}
          >
            <Compass size={14} /> Custom Quote
          </button>
        }
      />

      {/* Hero Section with Scenic Himalayan Backdrop */}
      <section className="tv-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/travel.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap tv-hero__in">
          <span className="t-eyebrow">
            {customizer?.customData?.heroEyebrow || 'Curated Indian Holidays · Flights, Stays & Local Guides'}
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
              <>Discover the soul of India, crafted for <em>unforgettable journeys</em>.</>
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
              'From snow-draped Himalayan passes in Manali and Ladakh to tranquil Kerala backwaters, royal Jaipur palaces, and sacred Ganga evenings in Rishikesh—travel seamlessly with local experts.'}
          </p>

          <div className="t-actions">
            <button type="button" className="t-btn t-btn--p" onClick={() => openInquiry()}>
              Start Planning Your Trip <ArrowRight size={16} />
            </button>
            <a href="#destinations" className="t-btn t-btn--o">
              Explore Destinations
            </a>
          </div>

          {/* Search Bar */}
          <form
            className="tv-search-bar t-glass t-glow-border"
            onSubmit={(e) => {
              e.preventDefault()
              openInquiry(selectedDest)
            }}
          >
            <label>
              <MapPin size={16} />
              <select
                aria-label="Select Destination"
                value={selectedDest}
                onChange={(e) => setSelectedDest(e.target.value)}
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.place} — {d.category}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <Calendar size={16} />
              <select aria-label="Select Travel Month" defaultValue="December 2026">
                <option>December 2026 (Winter)</option>
                <option>January 2027 (New Year)</option>
                <option>February 2027 (Spring)</option>
                <option>March 2027 (Holi Special)</option>
              </select>
            </label>
            <label>
              <Users size={16} />
              <select aria-label="Select Travelers" defaultValue="2 Travelers (Couple)">
                <option>1 Traveler (Solo)</option>
                <option>2 Travelers (Couple)</option>
                <option>3–5 Travelers (Family)</option>
                <option>6+ Travelers (Group)</option>
              </select>
            </label>
            <button type="submit" className="t-btn t-btn--p tv-search-btn">
              <Search size={16} /> Find Packages
            </button>
          </form>
        </div>
      </section>

      {/* Stats Section */}
      <section className="tv-stats">
        <div className="t-wrap tv-stats__grid">
          {[
            ['48,000+', 'Happy Travelers', 'Seamless trips hosted across 28 Indian states'],
            ['120+', 'Destinations', 'Handpicked hills, beaches, heritage & spiritual circuits'],
            ['350+', 'Expert Guides', 'Certified local storytellers & mountain expedition leads'],
            ['4.9★', '5-Star Reviews', '12,400+ verified traveler ratings on Google & Trustpilot'],
          ].map(([num, label, sub]) => (
            <div key={label} className="tv-stat-box">
              <strong>{num}</strong>
              <span>{label}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="t-sec t-sec--alt" id="destinations">
        <div className="t-wrap">
          <div className="tv-filter-row">
            <Head
              eyebrow="Signature Circuits"
              title="Popular Destinations Across India"
              sub="Filter by travel vibe and customize any itinerary with private transfers, boutique stays, and guided tours."
            />
            <div className="tv-chips" role="tablist" aria-label="Destination Categories">
              {categories.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  className={`tv-chip ${filter === tab ? 'on' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="tv-grid">
            {shown.map((d) => {
              const Icon = d.icon
              return (
                <article key={d.id} className="tv-card">
                  <div className={`tv-card__art t-art t-art--${d.art}`}>
                    <Icon size={44} className="tv-card__art-icon" aria-hidden="true" />
                    <span className="tv-card__tag">{d.tag}</span>
                    <span className="tv-card__price">{d.price} / person</span>
                  </div>
                  <div className="tv-card__body">
                    <div className="tv-card__top">
                      <span className="tv-card__loc">
                        <MapPin size={13} /> {d.place}
                      </span>
                      <span className="tv-card__rating">
                        <Star size={13} /> {d.rating}
                      </span>
                    </div>
                    <h3>{d.name}</h3>
                    <div className="tv-card__duration">
                      <Clock size={13} /> {d.duration} · {d.category}
                    </div>
                    <p className="tv-card__meta">{d.meta}</p>
                    <div className="tv-card__footer">
                      <small>{d.highlights}</small>
                      <button
                        type="button"
                        className="t-btn t-btn--p t-btn--sm"
                        onClick={() => openInquiry(d.name)}
                      >
                        Inquire Now <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Travel With Us Section */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="The WanderIndia Promise"
            title="Why Travel With Us"
            sub="Designed by Indian travel specialists so every sunrise, transfer, and stay feels effortless."
          />
          <div className="tv-why-grid">
            {whyUs.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="tv-why-card">
                  <span className="tv-why-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Booking Inquiry Modal */}
      {modalOpen && (
        <div className="tv-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="tv-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="tv-modal-header">
              <div>
                <h3>Plan Your Custom Trip</h3>
                <small>Tailored itinerary &amp; instant quote for {selectedDest}</small>
              </div>
              <button
                type="button"
                className="tv-close-btn"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            {modalSuccess ? (
              <div className="tv-modal-success">
                <CheckCircle2 size={48} className="tv-success-icon" />
                <h4>Trip Inquiry Received!</h4>
                <p>
                  Thank you for choosing <strong>WanderIndia Travels</strong>. Your customized itinerary and Winter
                  Special quote for <strong>{selectedDest}</strong> is being prepared—our destination specialist will
                  reach out within 30 minutes.
                </p>
                <button type="button" className="t-btn t-btn--p" onClick={() => setModalOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitInquiry} className="tv-form">
                <label>
                  <span>Full Name</span>
                  <input type="text" placeholder="e.g. Aarav Sharma" defaultValue="Aarav Sharma" required />
                </label>
                <div className="tv-form__row">
                  <label>
                    <span>Phone / WhatsApp</span>
                    <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98110 54321" required />
                  </label>
                  <label>
                    <span>Preferred Departure Date</span>
                    <input type="date" defaultValue="2026-12-18" required />
                  </label>
                </div>
                <div className="tv-form__row">
                  <label>
                    <span>Destination Package</span>
                    <select value={selectedDest} onChange={(e) => setSelectedDest(e.target.value)}>
                      {destinations.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.price})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>Number of Travelers</span>
                    <select defaultValue="2 Adults">
                      <option>1 Adult (Solo)</option>
                      <option>2 Adults</option>
                      <option>3–4 Travelers</option>
                      <option>5+ Group</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="t-btn t-btn--p tv-form__submit">
                  Get Free Custom Itinerary &amp; Quote <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Our Story"
        title="12 Years of Crafting Unforgettable Indian Journeys"
        lead="WanderIndia was founded in 2013 by three passionate travellers who had covered every corner of the subcontinent. We started with weekend treks to Coorg and today curate 500+ itineraries across 28 Indian states — with a 98% satisfaction score and 40,000+ happy travellers."
        image="/tpl-bg/travel.jpg"
        secondaryImage="/tpl-bg/travel_3.jpg"
        badgeTitle="40K+ Travellers"
        badgeSub="Journeys Crafted"
        points={[
          'IATA-certified travel agency with RBI-approved foreign exchange and visa assistance',
          'Proprietary Trip DNA technology personalises every itinerary to your travel style and pace',
          '24/7 on-trip concierge — your dedicated travel manager answers calls any time, anywhere',
          'Carbon-neutral pledge: we offset emissions for every trip booked through partner reforestation projects',
        ]}
        metrics={[
          ['40K+', 'Travellers'],
          ['500+', 'Itineraries'],
          ['98%', 'Satisfaction'],
          ['28', 'States Covered'],
        ]}
        ctaLabel="Plan My Trip"
      />

      <TplTestimonials
        eyebrow="Traveller Stories"
        title="Journeys That Changed Lives"
        sub="From first-time solo backpackers to families planning their dream holiday — here is what our travellers say about WanderIndia."
        items={[
          {
            name: 'Ankit Mehta',
            role: 'Software Engineer · Solo Traveller',
            tag: 'Ladakh Bike Trip',
            quote: 'The Ladakh Bike Odyssey was the most epic 12 days of my life. Every detail was sorted — bike servicing, emergency contacts, camping gear, altitude medicines. Zero stress, only adventure.',
          },
          {
            name: 'Priya & Rahul Sharma',
            role: 'Couple · Anniversary Trip',
            tag: 'Kerala Houseboat',
            quote: 'Our houseboat on Alleppey backwaters was absolute paradise. WanderIndia arranged personalised sunset dinners and local village tours that no booking site would know about. Truly magical.',
          },
          {
            name: 'Meena Pillai',
            role: 'Retired Teacher · First Solo Trip at 58',
            tag: 'Rajasthan Heritage',
            quote: 'I was nervous about my first solo trip at 58. The WanderIndia team held my hand through everything — from packing advice to escorted forts tours. I am already planning Spiti Valley next!',
          },
          {
            name: 'The Kapoor Family',
            role: 'Family of 5 · Andaman Trip',
            tag: 'Family Package',
            quote: 'Five people, three generations, and everyone was happy! The Andaman trip had perfect balance of beach time, historical tours, and snorkelling. The kids are still talking about it three months later.',
          },
          {
            name: 'Ravi Krishnaswamy',
            role: 'Corporate Executive · Group Booking',
            tag: 'Team Offsite',
            quote: 'Booked a Coorg offsite for 35 colleagues. WanderIndia managed transport, resort, activities, and team-building programmes flawlessly. Best corporate travel partner we have ever used.',
          },
          {
            name: 'Sanjana Nair',
            role: 'Travel Blogger · Spiti Valley',
            tag: 'Off-Beat Trail',
            quote: 'As a travel blogger, I have high standards. WanderIndia found hidden homestays in Langza village and Chandratal camping that simply do not exist on any travel app. Incredible insider knowledge.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Travel FAQs"
        title="Before You Pack Your Bags"
        sub="Common questions about booking, customisation, cancellations, and what to expect on your WanderIndia journey."
        items={[
          { q: 'Can I customise an existing package or build a fully custom itinerary?', a: 'Absolutely! All our packages are fully customisable — travel dates, number of nights at each location, hotel category, activities, and transport mode. You can also start from scratch with our Trip DNA quiz and we will design an itinerary from the ground up within 24 hours.' },
          { q: 'What payment options are available and is EMI available?', a: 'We accept UPI, all major debit/credit cards, net banking, and NEFT/RTGS for transfers. EMI is available via HDFC, SBI, ICICI, and Axis Bank credit cards (3, 6, 12 months). A 25% advance confirms the booking with the balance due 15 days before departure.' },
          { q: 'What is the cancellation and refund policy?', a: 'Cancellations 30+ days before departure: 90% refund. 15–30 days: 60% refund. 7–15 days: 30% refund. Under 7 days: no refund except in medical emergencies (with certificate). Flight and train tickets follow airline/railway cancellation rules independently.' },
          { q: 'Do you assist with visa processing for destinations like Andaman, Lakshadweep, or restricted zones?', a: 'Yes. Andaman and Lakshadweep require Restricted Area Permits (RAP) and our team handles all documentation at no extra charge. For Lakshadweep specifically, we are one of the few agents with direct Government of India allocation quotas for the floating cottages.' },
          { q: 'Is travel insurance included in the packages?', a: 'Basic travel insurance covering medical emergencies and trip cancellation is included for all packages. We recommend upgrading to our Comprehensive Cover (₹699/person) which also includes adventure activity cover, luggage loss, and flight delay compensation.' },
          { q: 'What if I face an emergency during the trip?', a: 'Your dedicated WanderIndia travel manager is reachable 24/7 via WhatsApp and phone during your trip. We have emergency response SOPs for medical situations, natural disasters, political unrest, and missed connections — with direct contacts at hospitals and embassies in all our destinations.' },
        ]}
      />

      <TplContact
        eyebrow="Start Planning"
        title="Your Dream Trip is One Call Away"
        sub="Tell us your dream destination and travel style — our travel designers will craft a personalised itinerary within 24 hours."
        phone="+91 (800) 926-3374"
        email="plan@wanderindia.com"
        address="WanderIndia Travels, 3rd Floor, World Trade Centre, Cuffe Parade, Mumbai 400005"
        hours="Mon – Sat · 09:00 AM – 09:00 PM IST · Sun 10:00 AM – 06:00 PM"
        topics={['Custom Itinerary', 'Group Booking', 'Honeymoon Package', 'Corporate Offsite']}
        ctaLabel="Plan My Trip"
      />

      <TplFooter
        brand="WanderIndia Travels"
        blurb="Crafting soulful, worry-free holidays across India's mountains, coastlines, royal cities, and sacred riverfronts."
        cols={[
          {
            title: 'Top Destinations',
            items: ['Manali & Himachal', 'Goa Beaches', 'Jaipur & Rajasthan', 'Ladakh & Rishikesh', 'Kerala Backwaters'],
          },
          {
            title: 'Travel Styles',
            items: ['Hill Stations', 'Luxury Heritage', 'Spiritual Retreats', 'Himalayan Adventures'],
          },
          {
            title: 'Support',
            items: ['Custom Trip Planner', 'Group Bookings', 'Winter Offers', '24/7 Trip Concierge'],
          },
        ]}
        note="© 2026 WanderIndia Travels Pvt. Ltd. All rights reserved."
      />
    </div>
  )
}
