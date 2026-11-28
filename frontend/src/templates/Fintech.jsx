import { useState } from 'react'
import {
  ArrowRight,
  Banknote,
  BarChart3,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Lock,
  PiggyBank,
  Shield,
  Smartphone,
  TrendingUp,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const productTabs = ['All', 'Payments', 'Credit & EMI', 'Wealth & Insurance']

const products = [
  {
    id: 'upi',
    category: 'Payments',
    title: 'UPI Payments',
    badge: 'Zero MDR · Instant',
    sub: 'Lightning-fast UPI QR, AutoPay mandates, and omnichannel merchant checkout with 99.98% success rates.',
    highlights: ['0% merchant fee on RuPay & UPI', 'T+0 instant bank settlement', 'Soundbox & dynamic QR APIs'],
    icon: Smartphone,
  },
  {
    id: 'loans',
    category: 'Credit & EMI',
    title: 'Business Loans',
    badge: 'Up to ₹50 Lakhs',
    sub: 'Collateral-free working capital and GST-backed credit lines disbursed directly to your current account.',
    highlights: ['Approval in under 15 minutes', 'Flexible daily or monthly repayment', 'Interest rates starting 1.1%/mo'],
    icon: Banknote,
  },
  {
    id: 'mutual-funds',
    category: 'Wealth & Insurance',
    title: 'Mutual Funds',
    badge: '0% Commission Direct',
    sub: 'Build long-term wealth with zero-commission Direct Plans, smart SIPs, and automated treasury sweeps.',
    highlights: ['SEBI-registered advisory & SIPs', 'Start investing from ₹100/month', 'Instant redemption up to ₹50,000'],
    icon: TrendingUp,
  },
  {
    id: 'insurance',
    category: 'Wealth & Insurance',
    title: 'Insurance',
    badge: 'IRDAI Partnered',
    sub: 'Comprehensive health, term life, cyber fraud, and MSME transit protection tailored for modern India.',
    highlights: ['Paperless 2-minute policy issue', 'Cashless claims across 12,000+ hospitals', 'UPI & shopkeeper cyber cover'],
    icon: Shield,
  },
  {
    id: 'credit-cards',
    category: 'Credit & EMI',
    title: 'Credit Cards',
    badge: 'RuPay UPI Linked',
    sub: 'Metal & virtual corporate RuPay credit cards that work seamlessly on every UPI QR code across India.',
    highlights: ['Flat 2% cashback on UPI & SaaS', '45 days interest-free credit cycle', 'Instant virtual card issuance'],
    icon: CreditCard,
  },
  {
    id: 'emi-options',
    category: 'Credit & EMI',
    title: 'EMI Options',
    badge: 'No-Cost 3–24 Months',
    sub: 'Boost checkout conversions by offering instant cardless, debit-card, and UPI EMI plans to your customers.',
    highlights: ['18+ partner banks & NBFCs', 'Zero down-payment checkout flows', '1-click Aadhaar OTP verification'],
    icon: PiggyBank,
  },
]

const howItWorksSteps = [
  {
    step: '01',
    title: 'Download & Mobile Sign-Up',
    desc: 'Register with your Indian mobile number and link your business or personal bank account in 60 seconds.',
    icon: Smartphone,
  },
  {
    step: '02',
    title: 'Instant Video & e-KYC',
    desc: 'Verify PAN, Aadhaar, and GSTIN digitally via DigiLocker & NPCI rails with zero physical paperwork.',
    icon: CheckCircle2,
  },
  {
    step: '03',
    title: 'Activate Wallet, UPI & Credit',
    desc: 'Unlock your PayNova VPA, corporate RuPay card, API keys, and pre-approved working capital credit line.',
    icon: Wallet,
  },
  {
    step: '04',
    title: 'Transact, Invest & Scale',
    desc: 'Accept payments, automate vendor payouts, earn returns on idle cash, and track cashflow in real time.',
    icon: BarChart3,
  },
]

const securityFeatures = [
  {
    title: 'RBI Licensed & Regulated',
    desc: 'Operates under Reserve Bank of India Payment Aggregator and NBFC co-lending compliance frameworks.',
    tag: 'PA & NBFC Compliant',
    icon: Shield,
  },
  {
    title: 'NPCI & PCI-DSS Level 1',
    desc: 'Certified for UPI 2.0, RuPay tokenization, and international card data vault security standards.',
    tag: 'ISO 27001 · PCI-DSS',
    icon: Lock,
  },
  {
    title: '256-Bit TLS & Hardware HSM',
    desc: 'End-to-end encrypted payment payloads protected by FIPS 140-3 hardware security modules in Indian data centres.',
    tag: 'Data Residency in India',
    icon: Zap,
  },
  {
    title: 'AI Real-Time Fraud Shield',
    desc: 'Sub-20ms behavioral risk scoring blocks suspicious transactions, SIM-swap attempts, and velocity anomalies.',
    tag: '24/7 Risk Operations',
    icon: Users,
  },
]

export default function Fintech() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [activeTab, setActiveTab] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [accountType, setAccountType] = useState('UPI Payments')
  const [monthlyVolume, setMonthlyVolume] = useState('₹10 Lakhs – ₹50 Lakhs')

  const visibleProducts =
    activeTab === 'All' ? products : products.filter((item) => item.category === activeTab)

  const openAccountModal = (productName) => {
    if (productName) setAccountType(productName)
    setModalOpen(true)
    setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="fn" id="top">
      {/* Top Compliance & Security Banner */}
      <div className="fn-banner">
        <div className="t-wrap fn-banner__in">
          <span>
            <Shield size={14} /> <strong>RBI Licensed</strong> Payment Aggregator & <strong>NPCI Certified</strong>{' '}
            UPI Partner · 100% Data Stored in India
          </span>
          <span className="fn-banner-badge">
            <Lock size={13} /> 256-Bit Bank-Grade Security
          </span>
        </div>
      </div>

      <TplNav
        brand="PayNova FinTech"
        links={['Home', 'Products', 'How It Works', 'Security', 'Developers', 'Support']}
        cta="Open Free Account"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm fn-nav-btn" onClick={() => openAccountModal()}>
            <Wallet size={14} /> Merchant Login
          </button>
        }
      />

      {/* Hero Section with 3D Glass Card Artwork */}
      <section className="fn-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/fintech.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap fn-hero__grid">
          <div className="fn-hero__in">
            <span className="t-eyebrow">
              {customizer?.customData?.heroEyebrow || 'UPI Payments · Instant Business Credit · Smart Wealth'}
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
                <>Modern digital payments &amp; lending built for <em>ambitious India</em>.</>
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
                'Accept zero-fee UPI payments, unlock instant collateral-free credit lines up to ₹50 Lakhs, and grow idle cash with SEBI-compliant treasury funds — all from one unified PayNova FinTech stack.'}
            </p>

            <div className="fn-hero__actions">
              <button type="button" className="t-btn t-btn--p" onClick={() => openAccountModal('UPI Payments')}>
                Open Free Account <ArrowRight size={16} />
              </button>
              <button type="button" className="t-btn t-btn--o" onClick={() => openAccountModal('Business Loans')}>
                Check Credit Eligibility
              </button>
            </div>

            {/* Quick Product & Volume Selector Bar */}
            <div className="fn-quick-bar t-glass">
              <div className="fn-quick-group">
                <label>Primary Solution</label>
                <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
                  {products.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="fn-quick-group">
                <label>Monthly Payment Volume</label>
                <select value={monthlyVolume} onChange={(e) => setMonthlyVolume(e.target.value)}>
                  <option value="Up to ₹10 Lakhs">Up to ₹10 Lakhs</option>
                  <option value="₹10 Lakhs – ₹50 Lakhs">₹10 Lakhs – ₹50 Lakhs</option>
                  <option value="₹50 Lakhs – ₹5 Crore">₹50 Lakhs – ₹5 Crore</option>
                  <option value="₹5 Crore+ (Enterprise)">₹5 Crore+ (Enterprise)</option>
                </select>
              </div>
              <button type="button" className="t-btn t-btn--p fn-quick-btn" onClick={() => openAccountModal()}>
                <IndianRupee size={16} /> Get Started
              </button>
            </div>
          </div>

          {/* 3D Holographic RuPay Card & Live Settlement Widget */}
          <div className="fn-hero__visual">
            <div className="fn-metal-card t-glow-border">
              <div className="fn-metal-card__top">
                <span>PAYNOVA CORPORATE</span>
                <em>RuPay · UPI</em>
              </div>
              <div className="fn-metal-card__chip" aria-hidden="true" />
              <div className="fn-metal-card__num">4532 •••• •••• 9042</div>
              <div className="fn-metal-card__foot">
                <div>
                  <small>CREDIT LIMIT</small>
                  <strong>₹50,00,000</strong>
                </div>
                <div>
                  <small>SETTLEMENT</small>
                  <strong>T+0 Instant</strong>
                </div>
              </div>
            </div>

            <div className="fn-settlement-pill t-glass">
              <span className="fn-pulse-dot" />
              <div>
                <small>Today&apos;s UPI Settled</small>
                <strong>₹4,82,950.00</strong>
              </div>
              <em>0% MDR</em>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics / Stats Section */}
      <section className="fn-stats">
        <div className="t-wrap fn-stats__grid">
          {[
            ['₹1.8L Cr+', 'Transactions Processed', 'Annualized UPI, card & payout volume'],
            ['18M+', 'Active Users', 'Individuals & MSMEs across 700+ districts'],
            ['6.5L+', 'Partner Merchants', 'Retailers, D2C brands & SaaS platforms'],
            ['99.98%', 'Platform Uptime', 'Multi-region NPCI switch redundancy'],
          ].map(([value, label, sub]) => (
            <div key={label} className="fn-stat-box">
              <strong>{value}</strong>
              <span>{label}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <div className="fn-products-head">
            <Head
              eyebrow="Financial Suite"
              title="Full-Stack Payments, Credit & Wealth"
              sub="Purpose-built financial products engineered for Indian consumers, high-growth startups, and MSMEs."
            />
            <div className="fn-tabs" role="tablist" aria-label="Product categories">
              {productTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`fn-tab ${activeTab === tab ? 'on' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="fn-product-grid">
            {visibleProducts.map((product) => {
              const Icon = product.icon
              return (
                <div key={product.id} className="fn-product-card">
                  <div className="fn-product-top">
                    <div className="fn-product-icon">
                      <Icon size={24} />
                    </div>
                    <span className="fn-product-badge">{product.badge}</span>
                  </div>
                  <h3>{product.title}</h3>
                  <p>{product.sub}</p>
                  <ul className="fn-product-list">
                    {product.highlights.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={14} /> <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="fn-product-btn" onClick={() => openAccountModal(product.title)}>
                    Explore {product.title} <ArrowRight size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section (4 Numbered Steps) */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Seamless Onboarding"
            title="Go Live in 4 Simple Steps"
            sub="100% digital onboarding powered by Aadhaar e-KYC, DigiLocker, and instant bank penny-drop verification."
          />
          <div className="fn-steps-grid">
            {howItWorksSteps.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.step} className="fn-step-card">
                  <div className="fn-step-head">
                    <span className="fn-step-num">{item.step}</span>
                    <span className="fn-step-icon">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Security & Trust Section */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Security & Trust"
            title="Engineered to Bank-Grade Standards"
            sub="Your funds and financial data are safeguarded by multi-layered encryption, Indian data residency, and continuous fraud monitoring."
          />
          <div className="fn-trust-grid">
            {securityFeatures.map((feat) => {
              const Icon = feat.icon
              return (
                <div key={feat.title} className="fn-trust-card">
                  <div className="fn-trust-icon">
                    <Icon size={22} />
                  </div>
                  <span className="fn-trust-tag">{feat.tag}</span>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Account Opening Modal */}
      {modalOpen && (
        <div className="fn-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="fn-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="fn-modal-header">
              <div>
                <h3>Open Your PayNova Account</h3>
                <small>Paperless e-KYC onboarding · Instant activation</small>
              </div>
              <button className="fn-close-btn" aria-label="Close modal" onClick={() => setModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {submitted ? (
              <div className="fn-modal-success">
                <CheckCircle2 size={48} className="fn-success-icon" />
                <h4>Account Application Created!</h4>
                <p>
                  Your PayNova onboarding ID <strong>#PNV-84920</strong> for <strong>{accountType}</strong> (
                  {monthlyVolume}) is ready. A secure e-KYC link has been sent to your mobile and email.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setModalOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="fn-form">
                <div className="fn-form__row">
                  <label>
                    <span>Full Name / Founder Name</span>
                    <input type="text" placeholder="e.g. Aarav Kulkarni" defaultValue="Aarav Kulkarni" required />
                  </label>
                  <label>
                    <span>Business or Brand Name</span>
                    <input type="text" placeholder="e.g. Kinetix Retail Pvt Ltd" defaultValue="Kinetix Retail Pvt Ltd" required />
                  </label>
                </div>
                <div className="fn-form__row">
                  <label>
                    <span>Work Email</span>
                    <input type="email" placeholder="aarav@kinetix.in" defaultValue="aarav@kinetix.in" required />
                  </label>
                  <label>
                    <span>Mobile Number (Aadhaar Linked)</span>
                    <input type="tel" placeholder="+91 98201 44510" defaultValue="+91 98201 44510" required />
                  </label>
                </div>
                <label>
                  <span>Select PayNova Product</span>
                  <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
                    {products.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Expected Monthly Volume</span>
                  <select value={monthlyVolume} onChange={(e) => setMonthlyVolume(e.target.value)}>
                    <option value="Up to ₹10 Lakhs">Up to ₹10 Lakhs</option>
                    <option value="₹10 Lakhs – ₹50 Lakhs">₹10 Lakhs – ₹50 Lakhs</option>
                    <option value="₹50 Lakhs – ₹5 Crore">₹50 Lakhs – ₹5 Crore</option>
                    <option value="₹5 Crore+ (Enterprise)">₹5 Crore+ (Enterprise)</option>
                  </select>
                </label>
                <button type="submit" className="t-btn t-btn--p fn-submit-btn">
                  Verify & Activate Account <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Our Story"
        title="Building India's Most Trusted FinTech Layer"
        lead="PayNova was founded in 2019 by ex-Razorpay and NPCI engineers who believed small merchants deserved the same payment infrastructure as large enterprises. Today we power 2M+ businesses across Bharat with zero-MDR UPI, instant credit, and automated wealth tools."
        image="/tpl-bg/fintech.jpg"
        secondaryImage="/tpl-bg/fintech_2.jpg"
        badgeTitle="₹2.1L Cr+"
        badgeSub="Payments Processed"
        points={[
          'RBI-licensed NBFC and NPCI-certified payment aggregator since 2021',
          '99.99% uptime SLA with multi-cloud failover architecture across 3 data centres',
          'PCI-DSS Level 1 and ISO 27001 certified — zero security incidents since inception',
          'API-first platform with 15-minute integration via pre-built SDKs for 12 languages',
        ]}
        metrics={[
          ['2M+', 'Active Merchants'],
          ['99.99%', 'Uptime SLA'],
          ['₹0', 'MDR on UPI'],
          ['15 min', 'API Integration'],
        ]}
        ctaLabel="Start Free Trial"
      />

      <TplTestimonials
        eyebrow="Merchant Stories"
        title="Businesses Growing with PayNova"
        sub="From street-side kirana stores to D2C brands and SaaS companies — PayNova powers payments for every kind of Indian business."
        items={[
          {
            name: 'Deepak Agarwal',
            role: 'Owner, FreshKart Grocery · Jaipur',
            tag: 'Kirana to Digital',
            quote: 'PayNova\'s QR setup took 10 minutes. Now 70% of my customers pay UPI and I get settlement by 11 AM every morning. Never thought payments would be this simple.',
          },
          {
            name: 'Nisha Mathur',
            role: 'Co-founder, Artisan Atelier · Bengaluru',
            tag: 'D2C Brand',
            quote: 'The EMI-on-UPI feature tripled our average order value. Customers love it and the settlement reconciliation in our dashboard saves 4 hours a week.',
          },
          {
            name: 'Rajan Chaudhary',
            role: 'CFO, TechEdge Solutions · Hyderabad',
            tag: 'SaaS Company',
            quote: 'We integrated PayNova\'s subscription billing API in one afternoon. Zero chargeback headaches, beautiful analytics, and the best support team in Indian FinTech.',
          },
          {
            name: 'Anjali Rao',
            role: 'Restaurant Chain Owner · Chennai',
            tag: 'Hospitality',
            quote: 'The business loan approval was faster than a food delivery! ₹20 lakhs in our account within 4 hours. Helped us open our third outlet during the busy season.',
          },
          {
            name: 'Sunil Kumar',
            role: 'Medical Store Owner · Lucknow',
            tag: 'Healthcare Retail',
            quote: 'PayNova\'s vendor payout feature helped me automate supplier payments. No more manual transfers — the system pays 50 suppliers every Monday automatically.',
          },
          {
            name: 'Priya Reddy',
            role: 'Founder, LearnOn EdTech · Pune',
            tag: 'EdTech Startup',
            quote: 'Subscription mandates via PayNova have a 97% success rate — far better than our previous gateway. Our ARR jumped 40% after switching. Absolutely worth it.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Quick Answers"
        title="PayNova FAQs"
        sub="Common questions about onboarding, fees, settlements, and compliance."
        items={[
          { q: 'What are the transaction charges for UPI and card payments?', a: 'UPI payments via RuPay and standard UPI are charged 0% MDR (zero merchant discount rate) as per RBI mandate. For cards, we charge 1.5–1.8% depending on card type (domestic debit, credit, international). Enterprise clients get custom rates.' },
          { q: 'How quickly will I receive settlement for my transactions?', a: 'Standard settlement is T+1 (next working day) for UPI and cards. With our PayNova Instant Settlement feature (available on Pro and Enterprise plans), funds are credited within 2 hours of transaction for an additional 0.25% fee.' },
          { q: 'How do I apply for a business loan?', a: 'Eligibility is determined automatically based on your PayNova payment history (minimum 3 months). Go to Dashboard → Credit → Check Eligibility. Approvals take 15 minutes; disbursement to your bank account happens within 4 hours.' },
          { q: 'Is PayNova compliant with RBI regulations?', a: 'Yes. PayNova is an RBI-licensed Payment Aggregator (PA-2023/09/XXX), NPCI-certified for UPI, and PCI-DSS Level 1 certified. We comply with all RBI Master Directions on PA/PGs and conduct quarterly third-party security audits.' },
          { q: 'Can I integrate PayNova with my existing ERP or accounting software?', a: 'Yes. We have pre-built plugins for Zoho Books, Tally Prime, SAP Business One, QuickBooks, and Shopify. Our REST API and webhooks allow custom integrations in any language. Developer sandbox is free and available immediately.' },
          { q: 'What support is available if there is a failed or disputed payment?', a: 'All transaction disputes are handled through our merchant dashboard with an average resolution time of 24 hours. For high-priority issues, 24/7 phone support is available on Pro and Enterprise plans. Email support responds within 2 hours.' },
        ]}
      />

      <TplContact
        eyebrow="Get In Touch"
        title="Ready to Accept Payments?"
        sub="Talk to our team for a personalised demo, pricing proposal, or integration support. We respond within 2 business hours."
        phone="+91 (800) 729-6682"
        email="merchant@paynova.in"
        address="PayNova Technologies, 8th Floor, Innovate Tower, HSR Layout Sector 7, Bengaluru 560102"
        hours="Mon – Sat · 09:00 AM – 09:00 PM IST (Emergency support 24/7)"
        topics={['New Merchant Onboarding', 'Integration Support', 'Loan Enquiry', 'Enterprise Pricing']}
        ctaLabel="Talk to Sales"
      />

      <TplFooter
        brand="PayNova FinTech"
        blurb="RBI-licensed digital payments, instant MSME credit lines, and automated wealth management built for India's digital economy."
        cols={[
          { title: 'Products', items: ['UPI Payments', 'Business Loans', 'Mutual Funds', 'Credit Cards'] },
          { title: 'Solutions', items: ['EMI Checkout', 'MSME Insurance', 'Vendor Payouts', 'Payment Links'] },
          { title: 'Compliance', items: ['RBI Guidelines', 'NPCI Certified', 'PCI-DSS Vault', 'Grievance Officer'] },
        ]}
        note="© 2026 PayNova FinTech Technologies Pvt. Ltd. All rights reserved."
      />
    </div>
  )
}
