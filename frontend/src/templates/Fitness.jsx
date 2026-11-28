import { useState } from 'react'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Dumbbell,
  Flame,
  Heart,
  Shield,
  Star,
  Target,
  Timer,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const programCategories = ['All', 'Strength', 'Yoga', 'CrossFit', 'Cardio', 'Personal Training']

const programs = [
  {
    id: 1,
    title: 'Olympic Barbell & Hypertrophy',
    category: 'Strength',
    level: 'Intermediate',
    duration: '60 Mins · Mon–Sat',
    intensity: '520 kcal / session',
    batch: 'Max 14 Members',
    highlight: 'Progressive overload & biomechanical form coaching',
    icon: Dumbbell,
  },
  {
    id: 2,
    title: 'Ashtanga Vinyasa & Pranayama',
    category: 'Yoga',
    level: 'All Levels',
    duration: '55 Mins · Daily Batches',
    intensity: '260 kcal / session',
    batch: 'Max 18 Members',
    highlight: 'Mobility flow, breathwork & stress recovery',
    icon: Heart,
  },
  {
    id: 3,
    title: 'MetCon WOD & Kettlebell Conditioning',
    category: 'CrossFit',
    level: 'High Intensity',
    duration: '45 Mins · Morning & Eve',
    intensity: '680 kcal / session',
    batch: 'Max 12 Members',
    highlight: 'Functional power, sled pushes & partner WODs',
    icon: Flame,
  },
  {
    id: 4,
    title: 'HIIT Burn & Zone-2 Endurance',
    category: 'Cardio',
    level: 'Beginner–Pro',
    duration: '40 Mins · 6 Days / Week',
    intensity: '600 kcal / session',
    batch: 'Max 20 Members',
    highlight: 'Heart-rate tracked intervals on Concept2 & Assault bikes',
    icon: Zap,
  },
  {
    id: 5,
    title: '1-on-1 Body Recomposition Blueprint',
    category: 'Personal Training',
    level: 'Customised',
    duration: '60 Mins · Flexible Slots',
    intensity: 'Tailored Macro Plan',
    batch: '1-on-1 Dedicated',
    highlight: 'InBody 3D scan, weekly check-ins & Indian meal plans',
    icon: Target,
  },
  {
    id: 6,
    title: 'Power Yoga & Core Mobility',
    category: 'Yoga',
    level: 'Intermediate',
    duration: '50 Mins · Morning & Sunset',
    intensity: '340 kcal / session',
    batch: 'Max 16 Members',
    highlight: 'Deep core stability & desk-posture correction',
    icon: Shield,
  },
]

const plans = [
  {
    name: 'Basic',
    price: '₹999',
    period: '/mo',
    tagline: 'Ideal for consistent solo gym workouts',
    badge: 'Starter',
    features: [
      'Full access to strength & cardio floor',
      '1 monthly InBody composition assessment',
      'Locker room, steam & filtered hydration bar',
      'VitalForce mobile workout tracker app',
    ],
  },
  {
    name: 'Pro',
    price: '₹1,999',
    period: '/mo',
    tagline: 'Most popular for group classes & rapid fat loss',
    badge: 'Most Popular',
    popular: true,
    features: [
      'Unlimited Yoga, CrossFit & HIIT group classes',
      'Access to all 28 VitalForce centers pan-India',
      'Bi-weekly nutrition & Indian macro consultation',
      '4 complimentary guest passes every quarter',
    ],
  },
  {
    name: 'Elite',
    price: '₹3,499',
    period: '/mo',
    tagline: 'Complete 1-on-1 transformation & recovery suite',
    badge: 'All-Access',
    features: [
      '8 dedicated Personal Training sessions / month',
      'Unlimited group classes + Ice Bath & Sauna recovery',
      'Custom blood-biomarker & meal planning support',
      'Priority slot booking & freeze membership anytime',
    ],
  },
]

const trainers = [
  {
    name: 'Vikramaditya Rao',
    role: 'Head Strength & CrossFit Coach',
    cert: 'NSCA-CSCS, CrossFit Level 2',
    exp: '11+ Years Exp',
    rating: 4.9,
    reviews: 310,
    slot: 'Slots Open Today',
  },
  {
    name: 'Meera Nair',
    role: 'Lead Ashtanga & Mobility Instructor',
    cert: 'E-RYT 500, Yoga Alliance India',
    exp: '9+ Years Exp',
    rating: 5.0,
    reviews: 425,
    slot: 'Morning & Eve',
  },
  {
    name: 'Rohan Deshmukh',
    role: 'Transformation & Nutrition Specialist',
    cert: 'ACE CPT, Precision Nutrition L2',
    exp: '8+ Years Exp',
    rating: 4.9,
    reviews: 280,
    slot: 'Slots Open Today',
  },
  {
    name: 'Kavya Krishnan',
    role: 'HIIT & Athletic Conditioning Coach',
    cert: 'ACSM-CPT, Kettlebell Level 2',
    exp: '7+ Years Exp',
    rating: 4.8,
    reviews: 245,
    slot: 'Available Tomorrow',
  },
]

const stats = [
  ['42,000+', 'Active Members', 'Training daily across studios & live app'],
  ['180+', 'Expert Trainers', 'ACE, NSCA & Yoga Alliance certified coaches'],
  ['28', 'Fitness Centers', 'Bengaluru, Mumbai, Delhi NCR, Pune & Hyderabad'],
  ['14,500+', 'Transformation Stories', 'Verified fat-loss, strength & rehab milestones'],
]

export default function Fitness() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [activeCategory, setActiveCategory] = useState('All')
  const [annualBilling, setAnnualBilling] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState('Pro')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [trialProgram, setTrialProgram] = useState('Pro Membership · 7-Day Free Trial')
  const [memberName, setMemberName] = useState('Aarav Kulkarni')

  const visiblePrograms =
    activeCategory === 'All' ? programs : programs.filter((p) => p.category === activeCategory)

  const openTrialModal = ({ plan, program } = {}) => {
    if (plan) {
      setSelectedPlan(plan)
      setTrialProgram(`${plan} Membership · 7-Day Free Trial`)
    } else if (program) {
      setTrialProgram(program)
    } else {
      setTrialProgram(`${selectedPlan} Membership · 7-Day Free Trial`)
    }
    setConfirmed(false)
    setModalOpen(true)
  }

  const handleConfirm = (e) => {
    e.preventDefault()
    setConfirmed(true)
  }

  return (
    <div className="ft" id="top">
      {/* Top New Year Offer Banner */}
      <div className="ft-banner">
        <div className="t-wrap ft-banner__in">
          <span>
            <Flame size={14} /> <strong>New Year Offer 2026:</strong> Flat 30% Off Annual Memberships + Free InBody Scan &
            7-Day Trial
          </span>
          <span className="ft-offer-pill">
            <Trophy size={13} /> Use Code: VITAL2026
          </span>
        </div>
      </div>

      <TplNav
        brand="VitalForce Fitness"
        links={['Home', 'Programs', 'Plans', 'Trainers', 'Studios', 'Contact']}
        cta="Book Free Trial"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm ft-nav-btn" onClick={() => openTrialModal()}>
            <Calendar size={14} /> Free 7-Day Pass
          </button>
        }
      />

      {/* Hero Section with High-Energy Gym Photography */}
      <section className="ft-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/fitness.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap ft-hero__grid">
          <div className="ft-hero__copy">
            <span className="t-eyebrow">
              {customizer?.customData?.heroEyebrow || 'Strength · Mindful Yoga · High-Output Wellness'}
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
                <>Train stronger, breathe deeper, and <em>transform every day</em>.</>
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
                'India\'s next-generation fitness ecosystem combining Olympic-grade strength studios, authentic Ashtanga yoga shalas, and data-backed personal coaching under one roof.'}
            </p>

            <div className="ft-hero__actions">
              <button type="button" className="t-btn t-btn--p" onClick={() => openTrialModal()}>
                Start 7-Day Free Trial <ArrowRight size={16} />
              </button>
              <a href="#programs" className="t-btn t-btn--o">
                Explore Programs
              </a>
            </div>

            <div className="ft-hero__trust">
              <div>
                <strong>₹749/mo</strong>
                <small>Annual Plans Starting From</small>
              </div>
              <div className="ft-sep" />
              <div>
                <strong>4.9 ★</strong>
                <small>Member Rating (9,400+)</small>
              </div>
              <div className="ft-sep" />
              <div>
                <strong>05:30–22:30</strong>
                <small>All-Day Studio Hours</small>
              </div>
            </div>
          </div>

          <div className="ft-hero__card t-glass t-glow-border">
            <div className="ft-card-header">
              <span className="ft-badge">New Year Launch Pass</span>
              <h3>Claim Your 7-Day Trial</h3>
              <p>Pick your preferred studio hub and training track to lock in your complimentary pass.</p>
            </div>
            <div className="ft-quick-tracks">
              {[
                { label: 'Strength & Hypertrophy', meta: 'Olympic racks · Dumbbells up to 60 kg', icon: Dumbbell },
                { label: 'Ashtanga & Power Yoga', meta: 'Heated & open-air sunrise shalas', icon: Heart },
                { label: 'CrossFit & HIIT Burn', meta: 'Heart-rate zoned turf & rigs', icon: Flame },
              ].map((track) => {
                const Icon = track.icon
                return (
                  <button
                    key={track.label}
                    type="button"
                    className="ft-track-item"
                    onClick={() => openTrialModal({ program: track.label })}
                  >
                    <span className="ft-track-icon">
                      <Icon size={18} />
                    </span>
                    <div className="ft-track-copy">
                      <strong>{track.label}</strong>
                      <small>{track.meta}</small>
                    </div>
                    <ArrowRight size={15} />
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              className="t-btn t-btn--p"
              style={{ width: '100%', marginTop: '14px' }}
              onClick={() => openTrialModal()}
            >
              Book Instant Trial Slot
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="ft-stats">
        <div className="t-wrap ft-stats__grid">
          {stats.map(([num, label, sub]) => (
            <div key={label} className="ft-stat-box">
              <strong>{num}</strong>
              <span>{label}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section className="t-sec t-sec--alt" id="programs">
        <div className="t-wrap">
          <div className="ft-filter-row">
            <Head
              eyebrow="Signature Workouts"
              title="Curated Programs for Every Goal"
              sub="Filter across strength, mindfulness, and metabolic conditioning classes led by certified Indian coaches."
            />
            <div className="ft-chips" role="tablist" aria-label="Program categories">
              {programCategories.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`ft-chip ${activeCategory === cat ? 'on' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="ft-prog-grid">
            {visiblePrograms.map((prog) => {
              const Icon = prog.icon
              return (
                <div key={prog.id} className="ft-prog-card">
                  <div className="ft-prog-head">
                    <span className="ft-prog-icon">
                      <Icon size={20} />
                    </span>
                    <span className="ft-cat-tag">{prog.category}</span>
                    <span className="ft-level-tag">{prog.level}</span>
                  </div>
                  <h3>{prog.title}</h3>
                  <p className="ft-prog-highlight">{prog.highlight}</p>
                  <div className="ft-prog-meta">
                    <div>
                      <small>
                        <Timer size={12} /> Schedule
                      </small>
                      <span>{prog.duration}</span>
                    </div>
                    <div>
                      <small>
                        <Flame size={12} /> Output
                      </small>
                      <span>{prog.intensity}</span>
                    </div>
                  </div>
                  <div className="ft-prog-footer">
                    <span className="ft-batch">
                      <Users size={13} /> {prog.batch}
                    </span>
                    <button
                      className="t-btn t-btn--p t-btn--sm"
                      onClick={() => openTrialModal({ program: prog.title })}
                    >
                      Try Class <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <section className="t-sec" id="plans">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Transparent Pricing"
            title="Flexible Memberships Built Around You"
            sub="Zero hidden registration fees. Pause anytime when travelling and upgrade seamlessly across all tiers."
          />
          <div className="ft-billing-toggle">
            <button
              type="button"
              className={!annualBilling ? 'on' : ''}
              onClick={() => setAnnualBilling(false)}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              className={annualBilling ? 'on' : ''}
              onClick={() => setAnnualBilling(true)}
            >
              Annual Plan <em>Save 25%</em>
            </button>
          </div>
          <div className="ft-plans-grid">
            {plans.map((plan) => {
              const isSelected = selectedPlan === plan.name
              const rawPrice = Number(plan.price.replace(/[^\d]/g, ''))
              const shownPrice = annualBilling ? `₹${Math.round(rawPrice * 0.75).toLocaleString('en-IN')}` : plan.price
              return (
                <div
                  key={plan.name}
                  className={`ft-plan-card t-card-shine ${plan.popular ? 'ft-plan-card--popular t-glow-border' : ''} ${
                    isSelected ? 'is-selected' : ''
                  }`}
                >
                  <div className="ft-plan-top">
                    <span className="ft-plan-badge">{plan.badge}</span>
                    <h3>{plan.name}</h3>
                    <p>{plan.tagline}</p>
                  </div>
                  <div className="ft-plan-price">
                    <strong>{shownPrice}</strong>
                    <span>{plan.period}</span>
                  </div>
                  <ul className="ft-plan-features">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <CheckCircle2 size={15} /> <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`t-btn ${plan.popular || isSelected ? 't-btn--p' : 't-btn--o'}`}
                    style={{ width: '100%' }}
                    onClick={() => openTrialModal({ plan: plan.name })}
                  >
                    {isSelected ? `Continue with ${plan.name}` : `Choose ${plan.name}`} <ArrowRight size={15} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="t-sec t-sec--alt" id="trainers">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Coaching Collective"
            title="Train with India's Top Certified Coaches"
            sub="Former national athletes, strength scientists, and classical yoga acharyas dedicated to safe progression."
          />
          <div className="ft-trainer-grid">
            {trainers.map((t) => (
              <div key={t.name} className="ft-trainer-card">
                <div className="ft-trainer-avatar">
                  <span>
                    {t.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  <em className="ft-slot-badge">{t.slot}</em>
                </div>
                <div className="ft-trainer-info">
                  <div className="ft-trainer-rating">
                    <Star size={14} fill="currentColor" /> {t.rating} <span>({t.reviews} reviews)</span>
                  </div>
                  <h3>{t.name}</h3>
                  <p className="ft-trainer-role">{t.role}</p>
                  <small className="ft-trainer-cert">{t.cert}</small>
                  <div className="ft-trainer-footer">
                    <span>{t.exp}</span>
                    <button
                      className="t-btn t-btn--p t-btn--sm"
                      onClick={() => openTrialModal({ program: `1-on-1 Trial with ${t.name}` })}
                    >
                      Book Session
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Trial Booking Modal */}
      {modalOpen && (
        <div className="ft-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="ft-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ft-modal-header">
              <div>
                <h3>Book Your Free 7-Day Trial</h3>
                <small>{trialProgram}</small>
              </div>
              <button className="ft-close-btn" aria-label="Close modal" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {confirmed ? (
              <div className="ft-modal-success">
                <CheckCircle2 size={48} className="ft-success-icon" />
                <h4>Trial Pass Confirmed!</h4>
                <p>
                  Welcome to VitalForce Fitness, <strong>{memberName}</strong>! Your 7-day pass for{' '}
                  <strong>{selectedPlan}</strong> ({trialProgram}) is active. Present pass code{' '}
                  <strong>#VF-2026</strong> at reception.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setModalOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="ft-form">
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    placeholder="e.g. Aarav Kulkarni"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    required
                  />
                </label>
                <div className="ft-form__row">
                  <label>
                    <span>Mobile Number</span>
                    <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98204 77120" required />
                  </label>
                  <label>
                    <span>Email Address</span>
                    <input type="email" placeholder="you@example.com" defaultValue="aarav.k@gmail.com" required />
                  </label>
                </div>
                <div className="ft-form__row">
                  <label>
                    <span>Membership Tier</span>
                    <select
                      value={selectedPlan}
                      onChange={(e) => {
                        setSelectedPlan(e.target.value)
                        setTrialProgram(`${e.target.value} Membership · 7-Day Free Trial`)
                      }}
                    >
                      {plans.map((p) => (
                        <option key={p.name} value={p.name}>
                          {p.name} ({p.price}
                          {p.period})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>Preferred City Hub</span>
                    <select defaultValue="Bengaluru — Indiranagar">
                      <option>Bengaluru — Indiranagar</option>
                      <option>Mumbai — Bandra West</option>
                      <option>Delhi NCR — CyberHub</option>
                      <option>Pune — Koregaon Park</option>
                    </select>
                  </label>
                </div>
                <div className="ft-form__row">
                  <label>
                    <span>Start Date</span>
                    <input type="date" defaultValue="2026-12-01" required />
                  </label>
                  <label>
                    <span>Preferred Batch</span>
                    <select defaultValue="Morning (07:00 AM)">
                      <option>Early Bird (06:00 AM)</option>
                      <option>Morning (07:00 AM)</option>
                      <option>Midday (12:30 PM)</option>
                      <option>Evening (06:30 PM)</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '12px' }}>
                  Activate 7-Day Free Pass
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Our Philosophy"
        title="Strength Meets Science, Community Meets Culture"
        lead="VitalForce was born in 2020 from a simple belief: fitness should be accessible, intelligent, and social. We opened our first 4,500 sq.ft. studio in Bengaluru's Indiranagar with 3 coaches and 60 members. Today we operate 14 studios across 5 cities with 25,000+ active members and India's most certified coaching team."
        image="/tpl-bg/fitness.jpg"
        secondaryImage="/tpl-bg/fit_3.jpg"
        badgeTitle="25K+"
        badgeSub="Active Members"
        points={[
          'Every coach holds internationally recognised certifications (ACE, NSCA, RYT-500, CrossFit L2)',
          'AI-powered daily workout personalisation adapts to your recovery metrics and goals',
          'All studios equipped with Eleiko, Rogue, and Life Fitness equipment — same as Olympic training centres',
          'Nutrition coaching included at no extra cost for Pro and Elite members',
        ]}
        metrics={[
          ['14', 'Studios'],
          ['80+', 'Expert Coaches'],
          ['6', 'Disciplines'],
          ['4.9★', 'Google Rating'],
        ]}
        ctaLabel="Claim 7-Day Pass"
      />

      <TplTestimonials
        eyebrow="Transformation Stories"
        title="Real Results from Real Members"
        sub="From desk workers to marathon runners, from stress to strength — our community has transformed thousands of lives."
        items={[
          {
            name: 'Pooja Sharma',
            role: 'Software Engineer · Bengaluru',
            tag: '18kg Lost',
            quote: 'Lost 18 kgs in 7 months with VitalForce\'s Strength & Nutrition Pro plan. The coaches actually care — they check on you, modify workouts when you are sick, and celebrate every small win.',
          },
          {
            name: 'Aryan Khanna',
            role: 'Entrepreneur · Delhi NCR',
            tag: 'Marathon Finisher',
            quote: 'From zero running background to completing my first half-marathon in 10 months. The Cardio & Endurance programme at VitalForce is structured brilliantly. Best investment I have made in myself.',
          },
          {
            name: 'Divya Nair',
            role: 'Teacher & Mother · Mumbai',
            tag: 'Yoga Journey',
            quote: 'The 6 AM Ashtanga Yoga batch is my daily anchor. Coach Meera\'s cues are spot-on and the studio energy is unmatched. I have been a member for 2 years and never missed a week.',
          },
          {
            name: 'Rohit Jain',
            role: 'Banker · Pune',
            tag: 'CrossFit Convert',
            quote: 'I was sceptical about CrossFit after injuries at other gyms. The VitalForce coaches assessed my mobility first, scaled everything appropriately, and now I deadlift 140 kgs at 44 years old.',
          },
          {
            name: 'Sneha Reddy',
            role: 'Nutritionist · Hyderabad',
            tag: 'Body Recomposition',
            quote: 'As a nutritionist myself, I am very particular about science-backed training. VitalForce\'s periodisation approach and body composition tracking are genuinely world-class — better than anything I have seen.',
          },
          {
            name: 'Kabir Singh',
            role: 'College Student · Bengaluru',
            tag: 'Student Member',
            quote: 'The student plan is affordable and the community is incredible. Made my closest friends at the 7 AM CrossFit batch. VitalForce is not just a gym — it is a lifestyle.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Quick Answers"
        title="Membership & Programme FAQs"
        sub="Everything you need to know before starting your VitalForce fitness journey."
        items={[
          { q: 'What is included in the 7-day free trial?', a: 'Your free trial includes unlimited access to all group classes (Yoga, CrossFit, Strength, HIIT), one 45-minute one-on-one coach consultation, a body composition assessment, and a personalised nutrition starter guide. No credit card required.' },
          { q: 'Can I freeze my membership if I travel or am injured?', a: 'Yes. Pro and Elite members can freeze for up to 60 days per year at no charge (minimum freeze period: 7 days). Basic plan members can freeze once per year for up to 30 days. Freeze requests must be submitted 48 hours in advance.' },
          { q: 'Are the classes suitable for complete beginners?', a: 'Absolutely. All our classes have beginner-friendly scaling options. We recommend starting with Foundations (a 3-session onboarding programme) before joining regular CrossFit classes. Yoga and Strength classes welcome all fitness levels.' },
          { q: 'Can I access multiple studios with one membership?', a: 'Pro and Elite plans include unlimited multi-studio access across all 14 VitalForce locations. Basic plan members get access to their home studio only but can pay ₹299 for a day pass at any other location.' },
          { q: 'Is personal training included in the membership?', a: 'Basic plan includes 1 PT session per month. Pro plan includes 4 PT sessions monthly. Elite plan includes unlimited individual sessions plus a dedicated coach. Additional PT sessions are ₹999 per 45-minute session.' },
          { q: 'What is your cancellation policy?', a: 'Monthly plans can be cancelled anytime with 30 days\' notice via the app. Annual plans are non-refundable after the first 15 days (cooling-off period), except in cases of medical emergency with documentation. No hidden charges.' },
          { q: 'Do you offer corporate wellness programmes?', a: 'Yes! Our Corporate Wellness packages include group memberships, on-site fitness assessments, monthly wellness workshops, and dedicated HR dashboards to track team engagement. Plans start at ₹699/employee/month for 20+ employees.' },
        ]}
      />

      <TplContact
        eyebrow="Join VitalForce"
        title="Your Fitness Journey Starts Here"
        sub="Talk to a coach, book a studio tour, or claim your free trial. Our team responds within 1 hour during business hours."
        phone="+91 (800) 848-2567"
        email="hello@vitalforce.fit"
        address="VitalForce HQ, 2nd Floor, 100 Feet Road, Indiranagar, Bengaluru 560038"
        hours="Studios Open: Mon – Sat 06:00 AM – 10:00 PM · Sun 07:00 AM – 08:00 PM"
        topics={['Free Trial Enquiry', 'Membership Upgrade', 'Corporate Wellness', 'Coach Hiring']}
        ctaLabel="Claim Free Trial"
      />

      <TplFooter
        brand="VitalForce Fitness"
        blurb="Modern Indian strength, yoga, and metabolic conditioning clubs designed to build lifelong vitality and community."
        cols={[
          { title: 'Programs', items: ['Strength Training', 'Ashtanga Yoga', 'CrossFit WOD', 'Personal Training'] },
          { title: 'Memberships', items: ['Basic (₹999/mo)', 'Pro (₹1,999/mo)', 'Elite (₹3,499/mo)', 'Corporate Wellness'] },
          { title: 'Studios', items: ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Pune & Hyderabad'] },
        ]}
        note="© 2026 VitalForce Fitness Pvt. Ltd. All rights reserved."
      />
    </div>
  )
}
