import { useState } from 'react'
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Cog,
  Cpu,
  Factory,
  FileText,
  Flame,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const capabilities = [
  {
    id: 'cnc',
    title: '5-Axis Precision CNC Machining',
    sub: 'High-tolerance turning and milling for aerospace and medical applications.',
    specs: ['Tolerance: ±0.005 mm', 'Materials: Titanium, SS316, Al 7075, Inconel', 'Capacity: 120,000 parts/mo'],
    icon: Cog,
  },
  {
    id: 'molding',
    title: 'High-Volume Injection Molding',
    sub: 'Cleanroom Class-8 plastic tooling and molding with automated pick-and-place robotics.',
    specs: ['Press Tonnage: 50T – 1800T', 'Multi-cavity high-durability molds', 'Resins: PEEK, PPS, ABS, PC'],
    icon: Boxes,
  },
  {
    id: 'sheet',
    title: 'Laser Cutting & Robotic Fabrication',
    sub: '15kW high-speed fiber laser cutting coupled with 6-axis robotic welding cells.',
    specs: ['Bed Size: Up to 4000 × 2000 mm', 'Thickness: 0.5 mm – 32 mm', 'Finishes: Powder, Anodized, Zinc'],
    icon: Flame,
  },
  {
    id: 'diecast',
    title: 'High-Pressure Aluminum Die Casting',
    sub: 'Automated cold and hot chamber die casting with real-time porosity X-ray verification.',
    specs: ['Alloys: ADC12, A380, AlSi10Mg', 'Shot Weights: Up to 14 kg', 'CMM Inspection: 100% Verified'],
    icon: Factory,
  },
  {
    id: 'supply',
    title: 'B2B Warehousing & Global Distribution',
    sub: 'Integrated ERP logistics, Kanban replenishment and door-to-door bonded air/sea freight.',
    specs: ['Warehouses: 6 Hubs in India & EU', '99.8% On-Time Fulfillment', 'JIT & VMI Inventory Support'],
    icon: Truck,
  },
  {
    id: 'electronics',
    title: 'Mechatronics & Electro-Mechanical Assembly',
    sub: 'Turnkey sub-assembly, PCB potting, harness routing and functional end-of-line testing.',
    specs: ['ESD Protected Cleanroom', 'Automated Optical Inspection', '100% Functional Burn-in Testing'],
    icon: Cpu,
  },
]

const sectors = [
  { name: 'Automotive & EV', desc: 'Chassis brackets, battery enclosures, powertrain castings' },
  { name: 'Aerospace & Defense', desc: 'Turbine fasteners, titanium structural fittings, avionics boxes' },
  { name: 'Energy & Hydraulics', desc: 'High-pressure manifolds, pump bodies, solar tracker frames' },
  { name: 'Medical Devices', desc: 'Surgical stainless steel handles, diagnostic instrument chassis' },
]

export default function Manufacturing() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [rfqOpen, setRfqOpen] = useState(false)
  const [rfqSent, setRfqSent] = useState(false)
  const [processType, setProcessType] = useState('5-Axis Precision CNC Machining')
  const [quantity, setQuantity] = useState('5,000 units')

  const handleRfq = (proc) => {
    if (proc) setProcessType(proc)
    setRfqOpen(true)
    setRfqSent(false)
  }

  const submitRfq = (e) => {
    e.preventDefault()
    setRfqSent(true)
  }

  return (
    <div className="mf" id="top">
      {/* ISO Certification Ribbon */}
      <div className="mf-cert-ribbon">
        <div className="t-wrap mf-cert-ribbon__in">
          <span>
            <Factory size={14} /> <strong>ISO 9001:2015</strong> & <strong>IATF 16949</strong> Certified Precision
            Engineering · 6 Production Hubs
          </span>
          <span className="mf-cert-badge">
            <ShieldCheck size={13} /> Zero-Defect Quality Assurance
          </span>
        </div>
      </div>

      <TplNav
        brand="IndusFlow Industrial"
        links={['Home', 'Capabilities', 'Sectors', 'Quality Standards', 'Supply Chain', 'Contact']}
        cta="Request an RFQ"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm mf-nav-btn" onClick={() => handleRfq()}>
            <FileText size={14} /> Request Quote
          </button>
        }
      />

      {/* Hero with Industrial Sparks & Precision Photography */}
      <section className="mf-hero t-hero-photo">
        <TplHeroMedia defaultImage="/tpl-bg/manufacturing.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap mf-hero__in">
          <span className="t-eyebrow">
            {customizer?.customData?.heroEyebrow || 'Precision Engineering · EV Components · Global Logistics'}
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
              <>Manufacturing &amp; distribution built for <em>heavy industry</em>.</>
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
              'Turnkey manufacturing for global OEMs. High-precision 5-axis CNC machining, high-volume injection molding, and end-to-end B2B supply chain distribution with zero-defect quality control.'}
          </p>

          <div className="mf-hero__actions">
            <button type="button" className="t-btn t-btn--p" onClick={() => handleRfq()}>
              Request Instant RFQ <ArrowRight size={16} />
            </button>
            <button type="button" className="t-btn t-btn--o" onClick={() => handleRfq()}>
              Download Technical Capabilities PDF
            </button>
          </div>

          {/* Quick RFQ Bar */}
          <div className="mf-rfq-bar t-glass t-glow-border">
            <div className="mf-rfq-group">
              <label>Select Process</label>
              <select value={processType} onChange={(e) => setProcessType(e.target.value)}>
                <option value="5-Axis Precision CNC Machining">5-Axis Precision CNC Machining</option>
                <option value="High-Volume Injection Molding">High-Volume Injection Molding</option>
                <option value="Laser Cutting & Robotic Fabrication">Laser Cutting & Sheet Fabrication</option>
                <option value="High-Pressure Aluminum Die Casting">High-Pressure Die Casting</option>
              </select>
            </div>
            <div className="mf-rfq-group">
              <label>Production Volume</label>
              <select value={quantity} onChange={(e) => setQuantity(e.target.value)}>
                <option value="500 units (Prototype/Pilot)">500 units (Pilot Batch)</option>
                <option value="2,500 units">2,500 units (Small Batch)</option>
                <option value="10,000 units">10,000 units (Production)</option>
                <option value="50,000+ units">50,000+ units (High Volume)</option>
              </select>
            </div>
            <button className="t-btn t-btn--p mf-rfq-btn" onClick={() => handleRfq()}>
              Get Custom Quote Estimate
            </button>
          </div>
        </div>
      </section>

      {/* Operations KPI Metrics */}
      <section className="mf-stats">
        <div className="t-wrap mf-stats__grid">
          {[
            ['2.5M+', 'Parts Produced / Mo', 'Automated round-the-clock lines'],
            ['99.8%', 'On-Time Delivery', 'Integrated ERP Kanban fulfillment'],
            ['±0.005mm', 'Machining Tolerance', 'Zeiss CMM coordinate verification'],
            ['45+', 'Countries Exported', 'Global sea, air & multimodal freight'],
          ].map(([n, l, sub]) => (
            <div key={l} className="mf-stat-box">
              <strong>{n}</strong>
              <span>{l}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Core Manufacturing Capabilities */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Plant Capabilities"
            title="Comprehensive Industrial Solutions"
            sub="Modern production facilities equipped with DMG MORI 5-axis machines, Trumpf fiber lasers, and KraussMaffei injection presses."
          />
          <div className="mf-cap-grid">
            {capabilities.map((c) => {
              const Icon = c.icon
              return (
                <div key={c.id} className="mf-cap-card">
                  <div className="mf-cap-icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.sub}</p>
                  <ul className="mf-spec-list">
                    {c.specs.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <button className="mf-cap-btn" onClick={() => handleRfq(c.title)}>
                    Request Technical RFQ <ArrowRight size={13} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Sectors Served"
            title="Trusted Across Mission-Critical Industries"
            sub="Engineered for harsh operating environments, certified traceability, and stringent international compliance."
          />
          <div className="mf-sector-grid">
            {sectors.map((s) => (
              <div key={s.name} className="mf-sector-card">
                <span className="mf-sector-pip" />
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive RFQ Modal */}
      {rfqOpen && (
        <div className="mf-modal-overlay" onClick={() => setRfqOpen(false)}>
          <div className="mf-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="mf-modal-header">
              <div>
                <h3>Request for Quotation (RFQ)</h3>
                <small>Technical review within 24 business hours</small>
              </div>
              <button className="mf-close-btn" onClick={() => setRfqOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {rfqSent ? (
              <div className="mf-modal-success">
                <CheckCircle2 size={48} className="mf-success-icon" />
                <h4>RFQ Submitted Successfully!</h4>
                <p>
                  Your RFQ ticket <strong>#IND-5529</strong> for <strong>{processType}</strong> ({quantity}) has been
                  assigned to our senior application engineering desk.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setRfqOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitRfq} className="mf-form">
                <div className="mf-form__row">
                  <label>
                    <span>Company Name</span>
                    <input type="text" placeholder="e.g. Apex Dynamics Ltd" defaultValue="Apex Dynamics Ltd" required />
                  </label>
                  <label>
                    <span>Contact Person</span>
                    <input type="text" placeholder="e.g. Vikram Malhotra" defaultValue="Vikram Malhotra" required />
                  </label>
                </div>
                <div className="mf-form__row">
                  <label>
                    <span>Business Email</span>
                    <input type="email" placeholder="procurement@company.com" defaultValue="v.malhotra@apexdynamics.com" required />
                  </label>
                  <label>
                    <span>Phone Number</span>
                    <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98110 98765" required />
                  </label>
                </div>
                <label>
                  <span>Manufacturing Process</span>
                  <select value={processType} onChange={(e) => setProcessType(e.target.value)}>
                    {capabilities.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Batch Quantity</span>
                  <input type="text" defaultValue={quantity} onChange={(e) => setQuantity(e.target.value)} required />
                </label>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '12px' }}>
                  Submit RFQ to Engineering Desk
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="30 Years of Industrial Excellence"
        title="Precision Engineering That Powers Global Supply Chains"
        lead="IndusFlow Industrial Technologies was established in 1994 in Pune's industrial heartland. What began as a 12-machine CNC job shop has grown into a 2.4-lakh sq.ft. multi-process manufacturing campus, supplying precision components to Tier-1 automotive, aerospace, and EV manufacturers across 18 countries."
        image="/tpl-bg/manufacturing.jpg"
        secondaryImage="/tpl-bg/mfg_2.jpg"
        badgeTitle="30 Years"
        badgeSub="of Manufacturing Excellence"
        points={[
          'ISO 9001:2015, IATF 16949, and AS9100D certifications for automotive, aerospace, and defence supply',
          '100% CMM-verified dimensional inspection on all critical tolerance components',
          'Industry 4.0 shopfloor with real-time OEE dashboards, IoT-linked CNC monitoring, and ERP-integrated QC',
          'Green manufacturing: 60% renewable energy usage, ISO 14001 environmental management certified',
        ]}
        metrics={[
          ['2.4L sqft', 'Manufacturing Campus'],
          ['320+', 'Skilled Engineers'],
          ['18', 'Export Countries'],
          ['99.8%', 'On-Time Delivery'],
        ]}
        ctaLabel="Request Factory Tour"
      />

      <TplTestimonials
        eyebrow="OEM Partnerships"
        title="Trusted by World-Class Manufacturers"
        sub="From Indian auto OEMs to European aerospace primes — here is what our long-term manufacturing partners say about IndusFlow."
        items={[
          {
            name: 'Suresh Nair',
            role: 'VP Procurement · Tata Motors Passenger Vehicles',
            tag: 'Automotive OEM',
            quote: 'IndusFlow supplies 140+ sheet metal components for our EV platform. Zero PPM rejections in the last 18 months. Their EDI integration with our ERP means zero manual PO handling. Exceptional supplier.',
          },
          {
            name: 'Prakash Mehta',
            role: 'Supply Chain Director · Mahindra Electric',
            tag: 'EV Supply Chain',
            quote: 'The battery tray die castings from IndusFlow meet our strictest dimensional tolerances. Their X-ray porosity testing and 100% CMM verification gives our quality team complete confidence.',
          },
          {
            name: 'Klaus Weber',
            role: 'Purchasing Manager · Bosch Automotive (India)',
            tag: 'Tier-1 Supplier',
            quote: 'We have been sourcing precision CNC components from IndusFlow for 7 years. IATF compliance, delivery accuracy, and their responsiveness during design change cycles is best-in-class.',
          },
          {
            name: 'Anjali Singh',
            role: 'Head of Manufacturing · SunPower Energy Systems',
            tag: 'Solar Energy',
            quote: 'IndusFlow\'s aluminium die casting expertise was critical for our grid-scale solar inverter housings. Lead times are half what competitors quoted, and quality is consistently better than spec.',
          },
          {
            name: 'Rajan Chaudhary',
            role: 'CEO · MedTech Innovations Pvt Ltd',
            tag: 'Medical Devices',
            quote: 'Medical-grade precision for surgical instrument components is uncompromising. IndusFlow\'s cleanroom capabilities and ISO 13485 awareness helped us achieve FDA 510(k) clearance on schedule.',
          },
          {
            name: 'Vikram Malhotra',
            role: 'Head of Procurement · HAL (Aerospace Division)',
            tag: 'Aerospace',
            quote: 'AS9100D certification and their titanium and Inconel CNC capabilities are rare in India. IndusFlow has become an indispensable partner for our indigenous aircraft component programme.',
          },
        ]}
      />

      <TplFaq
        eyebrow="RFQ & Partnership"
        title="Before You Send Your RFQ"
        sub="Common questions about our manufacturing capabilities, certifications, lead times, and supplier qualification process."
        items={[
          { q: 'What is the minimum batch size for a production order?', a: 'Minimum order quantities vary by process: CNC machining (50 pcs), injection molding (500 pcs for tooled parts), die casting (200 pcs), and laser cutting (10 pcs for prototypes). We accommodate smaller batches for prototype and NPI (New Product Introduction) phases at a tooling surcharge.' },
          { q: 'What certifications does IndusFlow hold?', a: 'We are certified to ISO 9001:2015, IATF 16949:2016 (automotive), AS9100D (aerospace & defence), ISO 14001:2015 (environment), and ISO 45001:2018 (occupational health). PED Directive compliance documentation is available for pressure vessel components.' },
          { q: 'What is the typical lead time from RFQ to first article delivery?', a: 'RFQ → Quotation: 24–48 hours. Quotation → PO → DFM review: 3–5 days. Prototype/First Article: 2–4 weeks depending on complexity. Production tooling (molds, dies): 6–10 weeks. Production delivery: 2–4 weeks from approved first article, depending on volume.' },
          { q: 'Can IndusFlow work with customer-supplied CAD files or reverse engineering?', a: 'Yes. We accept STEP, IGES, SolidWorks, CATIA, NX, and native DXF/DWG formats. For reverse engineering, our FARO laser scanning delivers sub-50-micron point clouds converted to production-ready CAD. 3D GD&T interpretation and DFM reports are provided at no charge.' },
          { q: 'What materials does IndusFlow process?', a: 'CNC: Titanium (Grade 5), Inconel 625/718, SS316L, Al 7075, Al 6061, Copper, Brass. Die Casting: ADC12, A380, AlSi10Mg. Injection Molding: PEEK, PPS, PA66-GF30, ABS, PC, PP. Sheet Metal: MS, SS304, Galvanised, HR/CR steel up to S690 QL.' },
          { q: 'How does IndusFlow handle export documentation for international clients?', a: 'Our export desk manages HS code classification, packing list and commercial invoice preparation, Certificate of Origin (Form-A/SAPTA), DGFT import-export documentation, and sea/air freight forwarding coordination. We export to USA, Germany, Japan, UK, UAE, and 12 other countries.' },
        ]}
      />

      <TplContact
        eyebrow="Engineering Desk"
        title="Send Us Your RFQ or Enquiry"
        sub="Our applications engineers review every RFQ within 24 hours. Upload your CAD or describe your requirement — we respond with a detailed quotation and DFM feedback."
        phone="+91 (20) 6600-5500"
        email="rfq@indusflow.in"
        address="IndusFlow Industrial Technologies, Plot D-14, Chakan MIDC Phase II, Pune, Maharashtra 410501"
        hours="Mon – Sat · 08:00 AM – 07:00 PM IST · Emergency: 24/7"
        topics={['Submit RFQ', 'Factory Audit / Visit', 'Supplier Qualification', 'Technical Partnership']}
        ctaLabel="Submit RFQ"
      />

      <TplFooter
        brand="IndusFlow Industrial"
        blurb="Precision manufacturing, heavy industrial machining, and scalable B2B distribution powering global supply chains since 1994."
        cols={[
          { title: 'Capabilities', items: ['CNC Machining', 'Injection Molding', 'Laser Fabrication', 'Die Casting'] },
          { title: 'Industries', items: ['Automotive & EV', 'Aerospace', 'Energy & Power', 'Medical Tech'] },
          { title: 'Quality', items: ['ISO 9001:2015', 'IATF 16949', 'CMM Inspection', 'RFQ Portal'] },
        ]}
        note="© 2026 IndusFlow Industrial Technologies Ltd. All rights reserved."
      />
    </div>
  )
}
