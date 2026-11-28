import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Eye,
  Flame,
  Heart,
  Megaphone,
  Palette,
  PenTool,
  Play,
  Share2,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Video,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const services = [
  {
    id: 'social',
    title: 'Viral Reels & Social Growth',
    tag: 'Instagram · YouTube Shorts',
    desc: 'Culture-first short-form reels, trend-jacking calendars, and creator-led storytelling engineered for Gen-Z & Bharat audiences.',
    metric: '4.2× Organic Reach Lift',
    icon: Share2,
  },
  {
    id: 'influencer',
    title: 'Creator & Influencer Seeding',
    tag: '1,400+ Indian Creators',
    desc: 'End-to-end creator scouting across Tier-1 & Tier-2 cities, script hooks, broadcast channels, and ROAS attribution.',
    metric: '5.1× Creator ROI',
    icon: Megaphone,
  },
  {
    id: 'paid',
    title: 'Performance Social & Meta Ads',
    tag: 'Meta · Google · Blinkit Ads',
    desc: 'Thumb-stopping creative testing matrices, multilingual video hooks, and automated funnel scaling for D2C startups.',
    metric: '4.8× Blended ROAS',
    icon: TrendingUp,
  },
  {
    id: 'content',
    title: 'Content & Meme Engineering',
    tag: 'Carousels · X · LinkedIn',
    desc: 'Founder-led LinkedIn personal branding, high-shareability Instagram carousels, and topical community banter.',
    metric: '18M+ Monthly Impressions',
    icon: PenTool,
  },
  {
    id: 'brand',
    title: 'D2C Brand & Packaging Design',
    tag: 'Identity · 3D Motion',
    desc: 'Vibrant visual identity systems, unboxing moments, and quick-commerce pack architecture built for instant shelf recall.',
    metric: '85+ Brand Launches',
    icon: Palette,
  },
  {
    id: 'video',
    title: 'Studio Films & CGI Reveals',
    tag: 'TVC · 3D Reels · Podcasts',
    desc: 'Cinema-grade brand films, 3D product teardowns, and creator podcast studio production in Mumbai & Bengaluru.',
    metric: '250M+ Video Views',
    icon: Video,
  },
]

const campaigns = [
  {
    id: 1,
    client: 'KayaVeda Naturals',
    category: 'Reels & Shorts',
    platform: 'Instagram · 18.5M Views',
    city: 'Mumbai',
    title: 'Festive Glow-Up: Scaling Organic Reel Commerce',
    summary: 'Hindi-English skincare creator series turning dermat education into viral festive checkout surges.',
    result: '+340% Revenue',
    likes: '482K',
    service: 'Viral Reels & Social Growth',
    art: 'a',
  },
  {
    id: 2,
    client: 'PaySathi FinTech',
    category: 'Paid Social',
    platform: 'YouTube · 14 States',
    city: 'Bengaluru',
    title: 'Vernacular Performance Funnel for Tier-2 MSMEs',
    summary: 'Regional creator explainers and Meta dynamic ads cutting merchant acquisition costs by 42% in 90 days.',
    result: '4.9× ROAS',
    likes: '215K',
    service: 'Performance Social & Meta Ads',
    art: 'b',
  },
  {
    id: 3,
    client: 'ChaiKatha Roasters',
    category: 'Brand Identity',
    platform: 'Blinkit & Zepto',
    city: 'Jaipur',
    title: 'Heritage Rebrand & Quick-Commerce Launch',
    summary: 'Bold modern-Indian visual system and scroll-stopping launch reels crafted for 10-minute grocery apps.',
    result: '3.2× Recall',
    likes: '190K',
    service: 'D2C Brand & Packaging Design',
    art: 'c',
  },
  {
    id: 4,
    client: 'VoltRide EV',
    category: 'Reels & Shorts',
    platform: 'YouTube & IG · 28M Reach',
    city: 'Pune',
    title: 'CGI Battery Reveal & Test-Ride Blitz',
    summary: '3D motion reels and moto-vlogger creator drops generating 42,000+ electric scooter pre-bookings.',
    result: '42K+ Bookings',
    likes: '640K',
    service: 'Studio Films & CGI Reveals',
    art: 'd',
  },
  {
    id: 5,
    client: 'ZariLoom Couture',
    category: 'Influencer Seeding',
    platform: '120+ Fashion Creators',
    city: 'New Delhi',
    title: 'Wedding Season Creator Lookbook Takeover',
    summary: 'Coordinated festive creator lookbooks paired with shoppable Instagram broadcast drops.',
    result: '₹6.8 Cr Sales',
    likes: '510K',
    service: 'Creator & Influencer Seeding',
    art: 'e',
  },
  {
    id: 6,
    client: 'FreshMandi Express',
    category: 'Paid Social',
    platform: 'Meta & Play Store',
    city: 'Hyderabad',
    title: 'Hyperlocal Pincode Growth & App Surge',
    summary: 'Telugu and Tamil creator hooks paired with automated WhatsApp retention journeys.',
    result: '2.4L+ Installs',
    likes: '175K',
    service: 'Content & Meme Engineering',
    art: 'a',
  },
]

const tabs = ['All', 'Reels & Shorts', 'Influencer Seeding', 'Paid Social', 'Brand Identity']

const testimonials = [
  {
    quote:
      'VibePulse turned our Instagram Reels from static posts into our #1 revenue channel within two quarters.',
    author: 'Meera Deshmukh',
    role: 'Co-Founder, KayaVeda Naturals · Mumbai',
    impact: '+340% D2C Growth',
  },
  {
    quote:
      'Their creator hooks and Meta creative testing slashed our merchant CAC by 42% right before our Series B.',
    author: 'Rohan Subramanian',
    role: 'VP Growth, PaySathi FinTech · Bengaluru',
    impact: '4.9× Blended ROAS',
  },
  {
    quote:
      'From packaging to Blinkit launch reels, they shipped fast and made our chai brand feel unmistakable.',
    author: 'Kabir Rathore',
    role: 'Founder, ChaiKatha Roasters · Jaipur',
    impact: '100K+ Launch Orders',
  },
]

export default function SocialMedia() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [filter, setFilter] = useState('All')
  const [liked, setLiked] = useState({ 1: true, 4: true })
  const [modalOpen, setModalOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [selectedService, setSelectedService] = useState('Viral Reels & Social Growth')

  const shown = filter === 'All' ? campaigns : campaigns.filter((c) => c.category === filter)

  const openModal = (service) => {
    if (service) setSelectedService(service)
    setSent(false)
    setModalOpen(true)
  }

  return (
    <div className="sm" id="top">
      <div className="sm-banner">
        <div className="t-wrap sm-banner__in">
          <span>
            <Sparkles size={14} /> Powering <strong>200+ Indian D2C & Creator Brands</strong> · 45M+ Monthly Social Reach
          </span>
          <span className="sm-banner__pill">
            <Award size={13} /> Meta & YouTube Creator Partner 2026
          </span>
        </div>
      </div>

      <TplNav
        brand="VibePulse Social"
        links={['Home', 'Services', 'Campaigns', 'Creators', 'Reviews']}
        cta="Launch Campaign"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm sm-nav-btn" onClick={() => openModal()}>
            <Target size={14} /> Free Social Audit
          </button>
        }
      />

      {/* Cinematic Studio Background Hero + Live Analytics Glass HUD */}
      <section className="sm-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/social.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap sm-hero__grid">
          <div className="sm-hero__copy">
            <span className="t-eyebrow">
              {customizer?.customData?.heroEyebrow || 'Social Media · Creator Economy · Viral Growth'}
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
                <>Turn scrolls into <em>culture</em>, creators &amp; revenue.</>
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
                'Full-stack social media marketing, viral Reels production, and 1,400+ Indian creator partnerships built for fast-scaling D2C startups and digital-first brands.'}
            </p>
            <div className="sm-hero__actions">
              <button type="button" className="t-btn t-btn--p" onClick={() => openModal()}>
                Start a Campaign <ArrowRight size={16} />
              </button>
              <a href="#sm-work" className="t-btn t-btn--o">
                <Eye size={16} /> Explore Viral Work
              </a>
            </div>
            <div className="sm-platforms">
              <span>
                <Camera size={15} /> Reels &amp; Broadcast
              </span>
              <span>
                <Play size={15} /> YouTube Shorts
              </span>
              <span>
                <TrendingUp size={15} /> Meta Performance
              </span>
            </div>
          </div>

          {/* Live Social Analytics HUD Widget */}
          <div className="sm-hud t-glass t-glow-border">
            <div className="sm-hud__top">
              <div>
                <small>LIVE CREATOR ENGINE</small>
                <strong>Campaign Velocity · Q4</strong>
              </div>
              <span className="sm-live-dot">
                <i /> Live
              </span>
            </div>

            <div className="sm-hud__kpis">
              <div>
                <small>Monthly Reach</small>
                <strong>45.8M</strong>
                <em>+214%</em>
              </div>
              <div>
                <small>Blended ROAS</small>
                <strong>4.9×</strong>
                <em>Meta + IG</em>
              </div>
              <div>
                <small>Active Creators</small>
                <strong>1,420</strong>
                <em>22 Cities</em>
              </div>
            </div>

            <div className="sm-hud__chart" aria-hidden="true">
              <svg viewBox="0 0 360 96" fill="none">
                <defs>
                  <linearGradient id="smWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--t-p)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="var(--t-p)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 78 C 40 72, 65 44, 110 52 C 155 60, 185 20, 235 28 C 280 35, 315 10, 360 6 L 360 96 L 0 96 Z"
                  fill="url(#smWave)"
                />
                <path
                  d="M0 78 C 40 72, 65 44, 110 52 C 155 60, 185 20, 235 28 C 280 35, 315 10, 360 6"
                  stroke="var(--t-p2)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="235" cy="28" r="5" fill="var(--t-p2)" />
                <circle cx="360" cy="6" r="5" fill="var(--t-p)" />
              </svg>
            </div>

            <div className="sm-hud__feed">
              <div>
                <Flame size={15} />
                <span>
                  <b>KayaVeda Festive Reel</b> hit 2.4M views in 18 hrs
                </span>
              </div>
              <div>
                <CheckCircle2 size={15} />
                <span>
                  <b>120 Creators</b> shipped Diwali unboxing drops
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="sm-stats">
        <div className="t-wrap sm-stats__grid">
          {[
            ['₹420 Cr+', 'Client Revenue Driven', 'Attributed across D2C & app funnels'],
            ['45M+', 'Followers Grown', 'Organic communities across IG, YT & LinkedIn'],
            ['1,250+', 'Viral Campaigns', 'Reels, CGI drops & creator sprints'],
            ['32', 'Industry Awards', 'Abby, ET BrandEquity & Kyoorius'],
          ].map(([num, label, sub]) => (
            <div key={label} className="sm-stat-box">
              <strong>{num}</strong>
              <span>{label}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="t-sec t-sec--alt" id="services">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Full-Funnel Social Stack"
            title="Built for the Attention Economy"
            sub="From thumb-stopping 15-second Reels to high-ROAS Meta performance funnels and creator networks."
          />
          <div className="sm-services-grid">
            {services.map((s) => {
              const Icon = s.icon
              return (
                <article key={s.id} className="sm-service-card t-card-shine">
                  <div className="sm-service-top">
                    <span className="t-ico">
                      <Icon size={22} />
                    </span>
                    <span className="sm-tag">{s.tag}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="sm-service-foot">
                    <strong>{s.metric}</strong>
                    <button type="button" className="t-btn t-btn--o t-btn--sm" onClick={() => openModal(s.title)}>
                      Brief Us <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Campaigns Showcase */}
      <section className="t-sec" id="sm-work">
        <div className="t-wrap">
          <div className="sm-work-head">
            <Head
              eyebrow="Viral Case Studies"
              title="Campaigns That Broke the Feed"
              sub="Filter by growth channel and inspect the metrics we drove for Indian consumer & tech brands."
            />
            <div className="t-chips" role="tablist" aria-label="Campaign categories">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  className={filter === tab ? 'on' : ''}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="sm-work-grid">
            {shown.map((c) => {
              const isLiked = !!liked[c.id]
              return (
                <article key={c.id} className="sm-case-card t-card-shine">
                  <div className={`sm-case-visual t-art t-art--${c.art}`}>
                    <div className="sm-case-top">
                      <span className="sm-pill">{c.category}</span>
                      <button
                        type="button"
                        className={`sm-like-btn ${isLiked ? 'is-liked' : ''}`}
                        onClick={() => setLiked((prev) => ({ ...prev, [c.id]: !prev[c.id] }))}
                        aria-label={`Like ${c.client} campaign`}
                      >
                        <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} />
                        <span>{c.likes}</span>
                      </button>
                    </div>
                    <div className="sm-case-result">
                      <strong>{c.result}</strong>
                      <small>{c.platform}</small>
                    </div>
                  </div>
                  <div className="sm-case-body">
                    <div className="sm-case-meta">
                      <span>{c.client}</span>
                      <span>·</span>
                      <span>{c.city}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.summary}</p>
                    <div className="sm-case-foot">
                      <span className="sm-case-service">{c.service}</span>
                      <button type="button" className="t-btn t-btn--p t-btn--sm" onClick={() => openModal(c.service)}>
                        Launch Similar <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials + CTA */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Founder Voices"
            title="Trusted by High-Growth Indian Brands"
            sub="Weekly creative sprints, transparent dashboards, and accountable revenue growth."
          />
          <div className="sm-quotes-grid">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="sm-quote-card t-glass">
                <div className="sm-quote-top">
                  <span className="sm-stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} size={13} fill="currentColor" />
                    ))}
                  </span>
                  <span className="sm-impact">{t.impact}</span>
                </div>
                <p>“{t.quote}”</p>
                <footer>
                  <strong>{t.author}</strong>
                  <small>{t.role}</small>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Modal */}
      {modalOpen && (
        <div className="t-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="t-modal-card t-glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="t-modal-header">
              <div>
                <h3>Book Your Free Social Growth Audit</h3>
                <small>Focus: {selectedService}</small>
              </div>
              <button type="button" className="t-close-btn" onClick={() => setModalOpen(false)} aria-label="Close modal">
                <X size={18} />
              </button>
            </div>
            {sent ? (
              <div className="t-modal-success">
                <CheckCircle2 size={48} className="t-success-icon" />
                <h4>Brief Locked In!</h4>
                <p>
                  Our Mumbai & Bengaluru creative leads will prepare your custom <strong>{selectedService}</strong> audit
                  and creator deck within 24 hours.
                </p>
                <button type="button" className="t-btn t-btn--p" onClick={() => setModalOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="t-modal-form"
              >
                <div className="t-form-row">
                  <label>
                    <span>Your Name</span>
                    <input type="text" defaultValue="Aarav Kapoor" required />
                  </label>
                  <label>
                    <span>Brand / Handle (@)</span>
                    <input type="text" defaultValue="@urbansutra.in" required />
                  </label>
                </div>
                <div className="t-form-row">
                  <label>
                    <span>Work Email</span>
                    <input type="email" defaultValue="aarav@urbansutra.in" required />
                  </label>
                  <label>
                    <span>Monthly Budget</span>
                    <select defaultValue="₹2.5L – ₹6L / mo">
                      <option>₹1L – ₹2.5L / mo</option>
                      <option>₹2.5L – ₹6L / mo</option>
                      <option>₹6L – ₹15L / mo</option>
                      <option>₹15L+ Pan-India</option>
                    </select>
                  </label>
                </div>
                <label>
                  <span>Primary Growth Track</span>
                  <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%' }}>
                  Get Free Channel Audit & Deck <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Who We Are"
        title="India's Most Creative Social Media Growth Studio"
        lead="VibePulse was born in 2021 from one insight: Indian brands needed creators who understood both viral culture and performance metrics. We are a 55-person team of content strategists, Reels directors, data analysts, and community managers operating from creator hubs in Mumbai, Bengaluru, and Delhi."
        image="/tpl-bg/social.jpg"
        secondaryImage="/tpl-bg/social_2.jpg"
        badgeTitle="850M+"
        badgeSub="Organic Views Delivered"
        points={[
          'Meta Business Partner and YouTube Certified Agency with priority support SLAs',
          'In-house 4K Reels studio with live-stream infrastructure, podcast rooms, and LED volume walls',
          'Proprietary Viral Velocity Algorithm tracks content timing, hook rates, and audience resonance in real-time',
          'Full performance transparency: live dashboard showing every rupee of ad spend and attributed GMV',
        ]}
        metrics={[
          ['200+', 'Brand Clients'],
          ['850M+', 'Organic Views'],
          ['4.2×', 'Avg ROAS'],
          ['55', 'Team Members'],
        ]}
        ctaLabel="Get Growth Proposal"
      />

      <TplTestimonials
        eyebrow="Brand Stories"
        title="Brands That Went Viral with VibePulse"
        sub="From D2C skincare startups to heritage FMCG brands — here is what our clients say about working with India's creator-first agency."
        items={[
          {
            name: 'Riya Chopra',
            role: 'CMO · LuminSkin D2C Brand',
            tag: '10× Revenue',
            quote: 'VibePulse built our entire Instagram presence from 800 to 340K followers in 9 months. The Reels content genuinely felt native — not like ads. Sales went 10× without any TV spend.',
          },
          {
            name: 'Arjun Verma',
            role: 'Founder · StreetWear Collective',
            tag: 'Viral Reel Hit',
            quote: 'One Reel VibePulse shot for us hit 18 million views in 48 hours. We sold out our entire drop in 6 hours. Their understanding of youth culture and trend timing is simply unmatched.',
          },
          {
            name: 'Meena Pillai',
            role: 'Head of Digital · Tata Cliq Fashion',
            tag: 'Enterprise Brand',
            quote: 'Managing creator campaigns at scale for a Tata brand requires precision and brand safety. VibePulse delivered both — 180 creators, zero brand safety incidents, and 320% above engagement targets.',
          },
          {
            name: 'Kabir Singh',
            role: 'Co-founder · FitFuel Nutrition',
            tag: 'Health & Wellness',
            quote: 'The influencer seeding programme for our protein launch was phenomenal. VibePulse matched us with creators who had real, engaged fitness audiences — not bought followers. ROAS was 5.8× in 3 months.',
          },
          {
            name: 'Priya Reddy',
            role: 'Digital Head · Manyavar Ethnic Wear',
            tag: 'Festival Campaign',
            quote: 'The Diwali campaign VibePulse ran was our highest-performing digital quarter ever. Regional content in 6 languages, 95 creators, and a trending audio that became a meme. Brilliant creative minds.',
          },
          {
            name: 'Suresh Nambiar',
            role: 'CEO · CloudMint SaaS',
            tag: 'B2B LinkedIn',
            quote: 'Did not think social media could work for B2B SaaS. VibePulse proved me wrong. LinkedIn thought leadership content drove 40% of our Q3 inbound pipeline. ROI was 7× better than Google Ads.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Agency FAQ"
        title="Working With VibePulse"
        sub="Everything you need to know before briefing India's most creative social media growth studio."
        items={[
          { q: 'What is the minimum engagement period and budget?', a: 'We work on 3-month minimum retainers for social media management and performance marketing. Minimum monthly retainer starts at ₹1.5 Lakhs for organic-only packages and ₹3 Lakhs for performance + influencer. One-off campaign briefs (product launches, festival drops) start at ₹2 Lakhs.' },
          { q: 'How does VibePulse source and vet influencers?', a: 'We maintain a vetted network of 4,500+ creators across Instagram, YouTube, and LinkedIn. All creators undergo audience quality audits (follower authenticity, engagement rate benchmarks, brand safety screening). We provide full audience demographic breakdown before campaign confirmation.' },
          { q: 'Can you handle both organic content creation and paid performance marketing?', a: 'Yes — this is our core strength. We call it the Organic-Paid Flywheel: strong organic content builds social proof, which then amplifies paid ads at lower CPMs. Brands that use both services see 2.4× better ROAS on average versus standalone performance campaigns.' },
          { q: 'Who owns the content produced by VibePulse?', a: 'Full intellectual property ownership transfers to the client upon full payment for all work produced. We retain no secondary rights. Creator content is licensed directly to the brand. Raw footage, design files, and scripts are delivered at project completion on request.' },
          { q: 'How do you measure and report campaign performance?', a: 'You get a live performance dashboard (access shared from day 1) showing real-time metrics: reach, impressions, saves, shares, story views, link clicks, attributed orders, CPL, ROAS, and customer acquisition cost. Weekly narrative reports with recommendations are delivered every Monday.' },
          { q: 'Do you work with vernacular or regional language content?', a: 'Yes. We produce content in Hindi, Marathi, Tamil, Telugu, Kannada, Bengali, and Gujarati. Our regional creator network covers tier-2 and tier-3 audiences which often have significantly better engagement and cost-per-action than English-language content.' },
        ]}
      />

      <TplContact
        eyebrow="Let's Create Together"
        title="Ready to Go Viral?"
        sub="Share your brand brief and we will respond with a custom growth strategy within 24 hours — no commitment required."
        phone="+91 (800) 842-7358"
        email="hello@vibepulse.in"
        address="VibePulse Social Studios, 4th Floor, Kamala Mills Compound, Lower Parel, Mumbai 400013"
        hours="Mon – Sat · 10:00 AM – 08:00 PM IST"
        topics={['Brand Growth Proposal', 'Influencer Campaign', 'Performance Ads', 'Content Retainer']}
        ctaLabel="Send Brief"
      />

      <TplFooter
        brand="VibePulse Social"
        blurb="India's creator-first social media growth, viral Reels production, and D2C performance marketing studio."
        cols={[
          { title: 'Services', items: ['Viral Reels & Shorts', 'Influencer Seeding', 'Meta Performance', 'Brand Identity'] },
          { title: 'Creators', items: ['Creator Network', 'Case Studies', 'D2C Playbooks', 'Podcast Studios'] },
          { title: 'Hubs', items: ['Lower Parel, Mumbai', 'Indiranagar, Bengaluru', 'Hauz Khas, Delhi', 'hello@vibepulse.in'] },
        ]}
        note="© 2026 VibePulse Social Pvt. Ltd. All rights reserved."
      />
    </div>
  )
}
