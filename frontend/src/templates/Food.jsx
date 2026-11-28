import { useState } from 'react'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChefHat,
  Clock,
  Flame,
  Leaf,
  MapPin,
  ShieldCheck,
  Star,
  Truck,
  Utensils,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const categories = ['North Indian', 'South Indian', 'Street Food', 'Desserts', 'Beverages']

const menuItems = [
  // North Indian
  {
    id: 1,
    category: 'North Indian',
    name: 'Old Delhi Butter Chicken',
    desc: 'Tandoor-roasted chicken tikka simmered in velvety tomato-fenugreek makhani gravy with white butter.',
    price: 349,
    prep: '22 mins',
    rating: 4.9,
    veg: false,
    tag: 'Bestseller',
  },
  {
    id: 2,
    category: 'North Indian',
    name: 'Dal Makhani & Garlic Naan',
    desc: '24-hour slow-cooked black urad lentils finished with Kasuri methi, cream, and two charred garlic naans.',
    price: 299,
    prep: '20 mins',
    rating: 4.9,
    veg: true,
    tag: "Chef's Pick",
  },
  {
    id: 3,
    category: 'North Indian',
    name: 'Amritsari Paneer Tikka Masala',
    desc: 'Charcoal-smoked cottage cheese cubes tossed in spiced onion-tomato masala with crisp bell peppers.',
    price: 319,
    prep: '18 mins',
    rating: 4.8,
    veg: true,
    tag: 'High Protein',
  },
  {
    id: 4,
    category: 'North Indian',
    name: 'Lucknowi Mutton Dum Biryani',
    desc: 'Aged basmati rice layered with saffron, kewra, and tender slow-braised mutton, served with burani raita.',
    price: 429,
    prep: '25 mins',
    rating: 5.0,
    veg: false,
    tag: 'Signature',
  },
  {
    id: 5,
    category: 'North Indian',
    name: 'Kashmiri Rogan Josh & Jeera Rice',
    desc: 'Aromatic braised lamb curry infused with Kashmiri red chillies, fennel, and cardamom over cumin basmati.',
    price: 389,
    prep: '24 mins',
    rating: 4.8,
    veg: false,
    tag: 'Spicy',
  },

  // South Indian
  {
    id: 6,
    category: 'South Indian',
    name: 'Madurai Ghee Roast Masala Dosa',
    desc: 'Crisp golden fermented crepe roasted in pure A2 cow ghee with spiced potato masala, sambar, and 3 chutneys.',
    price: 199,
    prep: '15 mins',
    rating: 4.9,
    veg: true,
    tag: 'Bestseller',
  },
  {
    id: 7,
    category: 'South Indian',
    name: 'Chettinad Pepper Chicken Bowl',
    desc: 'Fiery Tamil Nadu specialty with freshly pounded black pepper, curry leaves, and flaky Malabar parotta.',
    price: 339,
    prep: '20 mins',
    rating: 4.9,
    veg: false,
    tag: "Chef's Pick",
  },
  {
    id: 8,
    category: 'South Indian',
    name: 'Udupi Idli & Medu Vada Platter',
    desc: 'Three cloud-soft steamed rice cakes and crisp medu vada paired with drumstick sambar and coconut chutney.',
    price: 159,
    prep: '12 mins',
    rating: 4.8,
    veg: true,
    tag: 'Light & Fresh',
  },
  {
    id: 9,
    category: 'South Indian',
    name: 'Malabar Prawn Moilee',
    desc: 'Coastal Kerala delicacy of tiger prawns poached gently in coconut milk, ginger juliennes, and matta rice.',
    price: 419,
    prep: '22 mins',
    rating: 4.9,
    veg: false,
    tag: 'Coastal Special',
  },
  {
    id: 10,
    category: 'South Indian',
    name: 'Bisibele Bath & Boondi Raita',
    desc: 'Comforting Karnataka spiced lentil-rice medley tempered with cashews, desi ghee, and crunchy khara boondi.',
    price: 219,
    prep: '16 mins',
    rating: 4.7,
    veg: true,
    tag: 'Homestyle',
  },

  // Street Food
  {
    id: 11,
    category: 'Street Food',
    name: 'Mumbai Pav Bhaji Platter',
    desc: 'Amul butter-toasted ladi pav served with slow-mashed spiced vegetable bhaji, crisp onions, and lime.',
    price: 189,
    prep: '14 mins',
    rating: 4.9,
    veg: true,
    tag: 'Bestseller',
  },
  {
    id: 12,
    category: 'Street Food',
    name: 'Dilli Chole Bhature',
    desc: 'Tangy Pindi-style chickpeas cooked with anardana alongside two fluffy golden bhaturas and pickled chillies.',
    price: 209,
    prep: '16 mins',
    rating: 4.8,
    veg: true,
    tag: 'Weekend Favourite',
  },
  {
    id: 13,
    category: 'Street Food',
    name: 'Kolkata Chicken Kathi Roll Duo',
    desc: 'Flaky lachha paratha wrapped around smoky charred chicken tikka, egg wash, pickled onions, and mint chutney.',
    price: 249,
    prep: '15 mins',
    rating: 4.9,
    veg: false,
    tag: "Chef's Pick",
  },
  {
    id: 14,
    category: 'Street Food',
    name: 'Banarasi Tamatar Chaat',
    desc: 'Spiced roasted tomato mash drizzled with tamarind-date chutney, roasted cumin, and crunchy namakpara.',
    price: 149,
    prep: '10 mins',
    rating: 4.7,
    veg: true,
    tag: 'Tangy',
  },
  {
    id: 15,
    category: 'Street Food',
    name: 'Indore Poha & Saffron Jalebi',
    desc: 'Tempered flattened rice topped with pomegranate and Ratlami sev, paired with crisp saffron-soaked jalebi.',
    price: 139,
    prep: '12 mins',
    rating: 4.8,
    veg: true,
    tag: 'All-Day Combo',
  },

  // Desserts
  {
    id: 16,
    category: 'Desserts',
    name: 'Shahi Gulab Jamun (3 Pcs)',
    desc: 'Melt-in-mouth khoya dumplings soaked in warm cardamom-saffron sugar syrup with slivered pistachios.',
    price: 129,
    prep: '10 mins',
    rating: 4.9,
    veg: true,
    tag: 'Bestseller',
  },
  {
    id: 17,
    category: 'Desserts',
    name: 'Matka Kesar Phirni',
    desc: 'Slow-simmered ground basmati pudding infused with Pampore saffron, rose essence, and toasted almonds.',
    price: 149,
    prep: '10 mins',
    rating: 4.8,
    veg: true,
    tag: 'Chilled',
  },
  {
    id: 18,
    category: 'Desserts',
    name: 'Old Delhi Moong Dal Halwa',
    desc: 'Rich roasted yellow lentil fudge cooked in pure desi ghee with roasted cashews, green cardamom, and khoya.',
    price: 179,
    prep: '12 mins',
    rating: 4.9,
    veg: true,
    tag: "Chef's Pick",
  },
  {
    id: 19,
    category: 'Desserts',
    name: 'Rasmalai Tres Leches',
    desc: 'Saffron-cardamom soaked milk cakes layered with whipped malai cream and dried damask rose petals.',
    price: 199,
    prep: '10 mins',
    rating: 5.0,
    veg: true,
    tag: 'Fusion Hit',
  },
  {
    id: 20,
    category: 'Desserts',
    name: 'Filter Kaapi Tiramisu',
    desc: 'Chikmagalur filter coffee decoction-soaked sponge layered with mascarpone cream and dark cocoa dust.',
    price: 219,
    prep: '10 mins',
    rating: 4.8,
    veg: true,
    tag: 'Artisanal',
  },

  // Beverages
  {
    id: 21,
    category: 'Beverages',
    name: 'Patiala Alphonso Mango Lassi',
    desc: 'Thick churned curd blended with Ratnagiri Alphonso mango pulp, a hint of cardamom, and crushed pistachios.',
    price: 119,
    prep: '8 mins',
    rating: 4.9,
    veg: true,
    tag: 'Bestseller',
  },
  {
    id: 22,
    category: 'Beverages',
    name: 'Banarasi Masala Chai Flask',
    desc: 'Assam CTC brewed with crushed ginger, green cardamom, cloves, and tulsi in a 350ml spill-proof flask.',
    price: 139,
    prep: '10 mins',
    rating: 4.9,
    veg: true,
    tag: 'Serves 2',
  },
  {
    id: 23,
    category: 'Beverages',
    name: 'Madras Degree Filter Kaapi',
    desc: 'Authentic 80:20 coffee-chicory brass-filter decoction frothed with farm-fresh A2 milk and jaggery option.',
    price: 109,
    prep: '8 mins',
    rating: 4.8,
    veg: true,
    tag: "Chef's Pick",
  },
  {
    id: 24,
    category: 'Beverages',
    name: 'Konkan Kokum & Mint Cooler',
    desc: 'Refreshing coastal cooler crafted with sun-dried kokum syrup, roasted cumin, black salt, and fresh pudina.',
    price: 99,
    prep: '6 mins',
    rating: 4.7,
    veg: true,
    tag: 'Refreshing',
  },
  {
    id: 25,
    category: 'Beverages',
    name: 'Kesar Badam Shahi Thandai',
    desc: 'Chilled stone-ground almond milk infused with saffron strands, fennel seeds, black pepper, and rose petals.',
    price: 149,
    prep: '8 mins',
    rating: 4.9,
    veg: true,
    tag: 'Festive Classic',
  },
]

const features = [
  {
    icon: Flame,
    title: 'Freshly Cooked on Order',
    desc: 'Zero pre-cooked gravies or frozen curries. Every dish is fired fresh in our cloud kitchens the moment your order lands.',
  },
  {
    icon: Truck,
    title: '28-Minute Hot Dispatch',
    desc: 'Hyperlocal micro-kitchens and insulated thermal packaging keep your biryanis steaming and dosas crisp on arrival.',
  },
  {
    icon: ChefHat,
    title: 'Master Regional Ustads',
    desc: 'Recipes curated by heritage chefs from Old Delhi, Lucknow, Madurai, and Kolkata using single-origin whole spices.',
  },
  {
    icon: ShieldCheck,
    title: 'FSSAI Grade-A Hygiene',
    desc: 'Live kitchen temperature tracking, tamper-evident meal seals, and daily cold-chain audits across every partner hub.',
  },
  {
    icon: Leaf,
    title: 'Clean & Honest Ingredients',
    desc: 'Pure A2 cow ghee, stone-milled flours, zero artificial food colours, and traceable farm-sourced seasonal produce.',
  },
  {
    icon: MapPin,
    title: 'Pan-India Cloud Network',
    desc: '85+ tech-enabled cloud kitchens operating late-night till 2:00 AM across Bengaluru, Mumbai, Delhi NCR, and Pune.',
  },
]

const stats = [
  ['2.4M+', 'Orders Delivered', 'Piping hot meals across neighbourhoods'],
  ['18+', 'Cities Active', 'Bengaluru, Mumbai, Delhi NCR & more'],
  ['85+', 'Kitchen Partners', 'FSSAI Grade-A certified cloud hubs'],
  ['4.9 ★', '5-star Ratings', 'Rated across 1,80,000+ verified reviews'],
]

export default function Food() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [activeCategory, setActiveCategory] = useState('North Indian')
  const [vegOnly, setVegOnly] = useState(false)
  const [tray, setTray] = useState({ 1: 1 })
  const [orderOpen, setOrderOpen] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  const [selectedDish, setSelectedDish] = useState(menuItems[0].name)

  const filteredMenu = menuItems.filter(
    (item) => item.category === activeCategory && (!vegOnly || item.veg),
  )
  const trayCount = Object.values(tray).reduce((a, b) => a + b, 0)

  const handleOpenOrder = (dishName, id) => {
    if (dishName) setSelectedDish(dishName)
    if (id) setTray((t) => ({ ...t, [id]: (t[id] || 0) + 1 }))
    setOrderOpen(true)
    setOrderConfirmed(false)
  }

  const submitOrder = (e) => {
    e.preventDefault()
    setOrderConfirmed(true)
  }

  return (
    <div className="fo" id="top">
      {/* Top delivery & offer banner */}
      <div className="fo-banner">
        <div className="t-wrap fo-banner__in">
          <span>
            <Truck size={14} /> Express 28-Min Hot Delivery · Flat <strong>₹120 OFF</strong> on first order with code{' '}
            <strong>SPICE120</strong>
          </span>
          <span className="fo-offer-pill">
            <Award size={13} /> FSSAI Certified · Open till 2:00 AM
          </span>
        </div>
      </div>

      <TplNav
        brand="SpiceRoute Kitchen"
        links={['Home', 'Menu', 'Why Us', 'Cloud Kitchens', 'Contact']}
        cta="Order Now"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm fo-nav-btn" onClick={() => handleOpenOrder()}>
            <Utensils size={14} /> Meal Tray ({trayCount})
          </button>
        }
      />

      {/* Hero Section with Editorial Indian Food Background */}
      <section className="fo-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/food.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap fo-hero__grid">
          <div className="fo-hero__copy">
            <span className="t-eyebrow">
              {customizer?.customData?.heroEyebrow || "India's Regional Cloud Kitchen Network"}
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
                <>Authentic regional flavours, delivered <em>piping hot</em>.</>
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
                'From 24-hour simmered Old Delhi Dal Makhani to Madurai Ghee Roast Dosas, SpiceRoute Kitchen crafts chef-led Indian meals fresh to order and dispatches them to your doorstep in under 28 minutes.'}
            </p>

            <div className="fo-hero__actions">
              <button type="button" className="t-btn t-btn--p" onClick={() => handleOpenOrder()}>
                Order Fresh Meal <ArrowRight size={16} />
              </button>
              <a href="#menu" className="t-btn t-btn--o">
                Explore Full Menu
              </a>
            </div>

            <div className="fo-hero__trust">
              <div>
                <strong>28 Mins</strong>
                <small>Avg. Delivery Time</small>
              </div>
              <div className="fo-sep" />
              <div>
                <strong>100%</strong>
                <small>Zero Artificial Colours</small>
              </div>
              <div className="fo-sep" />
              <div>
                <strong>4.9 / 5</strong>
                <small>Customer Taste Score</small>
              </div>
            </div>
          </div>

          {/* Quick Express Order Card */}
          <div className="fo-hero__card t-glass t-glow-border">
            <div className="fo-card-header">
              <span className="fo-badge">Express Kitchen Dispatch</span>
              <h3>Quick Meal Order</h3>
              <p>Pick a signature dish and your neighbourhood hub for instant dispatch.</p>
            </div>
            <form className="fo-form" onSubmit={submitOrder}>
              <label>
                <span>Select Signature Dish</span>
                <select value={selectedDish} onChange={(e) => setSelectedDish(e.target.value)}>
                  {menuItems.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} — ₹{item.price}
                    </option>
                  ))}
                </select>
              </label>

              <div className="fo-form__row">
                <label>
                  <span>City Hub</span>
                  <select defaultValue="Bengaluru">
                    <option value="Bengaluru">Bengaluru (Indiranagar)</option>
                    <option value="Mumbai">Mumbai (Bandra West)</option>
                    <option value="Delhi">Delhi NCR (Gurugram)</option>
                    <option value="Pune">Pune (Koregaon Park)</option>
                    <option value="Hyderabad">Hyderabad (Jubilee Hills)</option>
                  </select>
                </label>
                <label>
                  <span>Portion / Spice</span>
                  <select defaultValue="Medium">
                    <option value="Mild">Mild · Regular</option>
                    <option value="Medium">Medium · Authentic</option>
                    <option value="Fiery">Extra Spicy · Desi</option>
                  </select>
                </label>
              </div>

              <label>
                <span>Delivery Address</span>
                <input type="text" placeholder="Flat / Street / Landmark" defaultValue="100 Feet Road, Indiranagar" required />
              </label>

              <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '6px' }}>
                Place Express Order <ArrowRight size={15} />
              </button>
            </form>
            {orderConfirmed && (
              <div className="fo-alert-success">
                <CheckCircle2 size={16} /> Order confirmed for {selectedDish}! Kitchen prep started (#SR-4821).
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="fo-stats">
        <div className="t-wrap fo-stats__grid">
          {stats.map(([num, label, sub]) => (
            <div key={label} className="fo-stat-box">
              <strong>{num}</strong>
              <span>{label}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section className="t-sec t-sec--alt" id="menu">
        <div className="t-wrap">
          <div className="fo-menu-head">
            <Head
              eyebrow="Crafted Fresh Daily"
              title="Explore Our Regional Indian Menu"
              sub="Curated regional classics cooked in small batches with freshly roasted spices and zero preservatives."
            />
            <div className="fo-menu-controls">
              <div className="fo-tabs" role="tablist" aria-label="Menu Categories">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    className={`fo-tab ${activeCategory === cat ? 'on' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`fo-veg-toggle ${vegOnly ? 'on' : ''}`}
                onClick={() => setVegOnly((v) => !v)}
                aria-pressed={vegOnly}
              >
                <Leaf size={14} /> Pure Veg Only
              </button>
            </div>
          </div>

          <div className="fo-menu-grid">
            {filteredMenu.map((item) => (
              <article key={item.id} className="t-card t-card-shine fo-menu-card">
                <div className="fo-menu-top">
                  <span className={`fo-diet-tag ${item.veg ? 'is-veg' : 'is-nonveg'}`}>
                    <Utensils size={12} /> {item.veg ? 'Pure Veg' : 'Chef Non-Veg'}
                  </span>
                  <span className="fo-menu-tag">{item.tag}</span>
                </div>

                <h3>{item.name}</h3>
                <p className="fo-menu-desc">{item.desc}</p>

                <div className="fo-menu-meta">
                  <span className="fo-menu-rating">
                    <Star size={14} fill="currentColor" /> {item.rating}
                  </span>
                  <span className="fo-menu-prep">
                    <Clock size={13} /> {item.prep}
                  </span>
                </div>

                <div className="fo-menu-footer">
                  <strong className="fo-price">₹{item.price}</strong>
                  <button
                    type="button"
                    className="t-btn t-btn--p t-btn--sm"
                    onClick={() => handleOpenOrder(item.name, item.id)}
                  >
                    Order Now <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Why Choose Us"
            title="Built for Speed, Obsessed with Taste"
            sub="We reimagined India's cloud kitchen stack from spice sourcing to thermal last-mile delivery."
          />
          <div className="fo-features-grid">
            {features.map((feat) => {
              const Icon = feat.icon
              return (
                <article key={feat.title} className="t-card fo-feature-card">
                  <span className="t-ico">
                    <Icon size={22} />
                  </span>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Order Modal */}
      {orderOpen && (
        <div className="fo-modal-overlay" onClick={() => setOrderOpen(false)}>
          <div className="fo-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="fo-modal-header">
              <div>
                <h3>Complete Your SpiceRoute Order</h3>
                <small>Freshly prepared &amp; delivered in 28 minutes</small>
              </div>
              <button className="fo-close-btn" aria-label="Close modal" onClick={() => setOrderOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {orderConfirmed ? (
              <div className="fo-modal-success">
                <CheckCircle2 size={48} className="fo-success-icon" />
                <h4>Order Confirmed &amp; Firing Now!</h4>
                <p>
                  Your order for <strong>{selectedDish}</strong> is being prepared at our nearest cloud kitchen. Live
                  tracking link for order <strong>#SR-9428</strong> has been sent to your phone.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setOrderOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitOrder} className="fo-form">
                <label>
                  <span>Selected Dish</span>
                  <select value={selectedDish} onChange={(e) => setSelectedDish(e.target.value)}>
                    {menuItems.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name} — ₹{item.price}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="fo-form__row">
                  <label>
                    <span>Your Name</span>
                    <input type="text" placeholder="e.g. Rohan Verma" defaultValue="Rohan Verma" required />
                  </label>
                  <label>
                    <span>Mobile Number</span>
                    <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98450 67890" required />
                  </label>
                </div>
                <label>
                  <span>Delivery Address</span>
                  <input
                    type="text"
                    placeholder="House / Apartment, Street, Landmark"
                    defaultValue="42, 12th Main Road, HAL 2nd Stage, Bengaluru"
                    required
                  />
                </label>
                <div className="fo-form__row">
                  <label>
                    <span>Quantity</span>
                    <select defaultValue="1">
                      <option value="1">1 Portion</option>
                      <option value="2">2 Portions</option>
                      <option value="3">3 Portions</option>
                      <option value="4">4 Portions (Family)</option>
                    </select>
                  </label>
                  <label>
                    <span>Payment Mode</span>
                    <select defaultValue="UPI">
                      <option value="UPI">UPI / GPay / PhonePe</option>
                      <option value="Card">Credit / Debit Card</option>
                      <option value="COD">Cash on Delivery</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '12px' }}>
                  Confirm &amp; Dispatch Order
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Our Story"
        title="Born in Mumbai, Beloved Across India"
        lead="SpiceRoute Kitchen started in 2021 from a single 400 sq.ft. dark kitchen in Andheri West. Today we operate 18 cloud kitchens across 6 cities, serving 50,000+ meals every month — crafted by chefs trained in heritage cuisine."
        image="/tpl-bg/food_2.jpg"
        secondaryImage="/tpl-bg/food_3.jpg"
        badgeTitle="50K+ Meals"
        badgeSub="Served every month"
        points={[
          'FSSAI-certified kitchens with daily third-party hygiene audits',
          'Locally sourced, seasonal ingredients — no artificial colours or MSG',
          'Partnered with Zomato, Swiggy, ONDC & Blinkit for city-wide coverage',
          '100% compostable packaging — zero single-use plastic',
        ]}
        metrics={[
          ['18', 'Cloud Kitchens'],
          ['4.9★', 'App Rating'],
          ['50K+', 'Monthly Meals'],
          ['6', 'Cities'],
        ]}
        ctaLabel="See Our Menu"
      />

      <TplTestimonials
        eyebrow="Customer Love"
        title="Real Reviews from Real Foodies"
        sub="Over 12,000 five-star reviews on Zomato, Swiggy, and Google — here are a few that made our kitchen team smile."
        items={[
          {
            name: 'Priya Nair',
            role: 'Regular Customer · Bengaluru',
            tag: 'Bestseller Fan',
            quote: 'The Butter Chicken is unreal — restaurant quality in 25 minutes! The packaging keeps everything piping hot and the naan arrives soft.',
          },
          {
            name: 'Arjun Kapoor',
            role: 'Software Engineer · Pune',
            tag: 'Daily Subscriber',
            quote: 'SpiceRoute is my lunch go-to. Dal Makhani every Thursday is a ritual now. Never missed a delivery, never compromised on taste.',
          },
          {
            name: 'Meena Reddy',
            role: 'Home Chef & Food Blogger',
            tag: 'South Indian Expert',
            quote: 'As a South Indian, I am very critical about authenticity. The Chettinad Chicken Curry here is better than most restaurants in Chennai!',
          },
          {
            name: 'Saurabh Desai',
            role: 'Corporate Catering Client · Mumbai',
            tag: 'Corporate Order',
            quote: 'We order 80+ meals for office every Friday. SpiceRoute never lets us down — punctual, hot, and the variety keeps the whole team happy.',
          },
          {
            name: 'Fatima Khan',
            role: 'Mother of Three · Hyderabad',
            tag: 'Family Pack',
            quote: 'The family combo meals are brilliant value. Kids love the Paneer Tikka and I love that there is no compromise on hygiene or quality.',
          },
          {
            name: 'Rohit Sharma',
            role: 'Late-Night Foodie · Delhi',
            tag: 'Night Delivery',
            quote: 'Ordered at 10:30 PM on a Friday and food arrived hot in 28 minutes. The Pav Bhaji was absolutely fire. Best cloud kitchen in Delhi NCR.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Quick Answers"
        title="Everything You Need to Know"
        sub="Common questions about ordering, delivery, and our food quality standards."
        items={[
          { q: 'What is the average delivery time?', a: 'We deliver in 25–35 minutes within our service zones. Real-time tracking is available via Zomato, Swiggy, or our ONDC partner apps once your order is dispatched.' },
          { q: 'Is there a minimum order value?', a: 'The minimum order is ₹199 for delivery. Orders above ₹499 get free delivery. For corporate or bulk orders of 10+ meals, contact us directly for special pricing.' },
          { q: 'Do you offer COD (Cash on Delivery)?', a: 'Yes, COD is available on orders below ₹1,500. We also accept UPI, all major credit/debit cards, and food wallets like Sodexo and Zeta.' },
          { q: 'Are your kitchens FSSAI certified?', a: 'All 18 SpiceRoute kitchens hold valid FSSAI licenses and are audited monthly by independent third-party food safety auditors. Certificates are available on request.' },
          { q: 'Can I customise spice levels or request allergen-free cooking?', a: 'Absolutely! Add a note in the special instructions. We handle nut-free, gluten-free (limited menu), and jain-friendly requests. Please mention severe allergies — we will contact you to confirm.' },
          { q: 'Do you offer corporate or bulk catering?', a: 'Yes! We cater for offices, events, and parties. Orders of 20+ meals receive 15% bulk discount and dedicated delivery coordination. Write to corporate@spiceroute.in.' },
          { q: 'What packaging do you use?', a: 'We use 100% compostable sugarcane bagasse and kraft paper packaging. No single-use plastic — a commitment we have maintained since day one.' },
          { q: 'What if my order arrives cold or is incorrect?', a: 'Contact us within 30 minutes of delivery through the app or WhatsApp. We will either send a fresh replacement or issue an instant full refund — no questions asked.' },
        ]}
      />

      <TplContact
        eyebrow="Reach SpiceRoute"
        title="Order Help or Partner With Us?"
        sub="For delivery queries, corporate catering, kitchen partnerships, or media enquiries — our team responds within 2 hours."
        phone="+91 (800) 762-7268"
        email="hello@spiceroute.in"
        address="SpiceRoute HQ, 14th Floor, BKC Tower A, Bandra Kurla Complex, Mumbai 400051"
        hours="Mon – Sun · 09:00 AM – 11:00 PM IST"
        topics={['Delivery Support', 'Corporate Catering', 'Kitchen Partnership', 'Media & PR']}
        ctaLabel="Send Message"
      />

      <TplFooter
        brand="SpiceRoute Kitchen"
        blurb="India's modern cloud kitchen collective bringing authentic regional cuisines from heritage recipes straight to your table."
        cols={[
          { title: 'Cuisines', items: ['North Indian', 'South Indian', 'Street Food', 'Desserts & Chai'] },
          { title: 'Order & Support', items: ['Track Order', 'Corporate Catering', 'Party Boxes', 'Gift Vouchers'] },
          { title: 'Company', items: ['Our Kitchens', 'Hygiene Standards', 'Partner With Us', 'Contact Us'] },
        ]}
        note="© 2026 SpiceRoute Kitchen Foods Pvt. Ltd. All rights reserved."
      />
    </div>
  )
}
