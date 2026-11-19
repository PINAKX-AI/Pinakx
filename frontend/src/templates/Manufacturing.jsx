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
import { Head, TplFooter, TplNav } from './parts.jsx'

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
          <button className="t-btn t-btn--outline t-btn--sm mf-nav-btn" onClick={() => handleRfq()}>
            <FileText size={14} /> Request Quote
          </button>
        }
      />

      {/* Hero */}
      <section className="mf-hero">
        <div className="t-wrap mf-hero__in">
          <span className="t-eyebrow">Precision Engineering · Scaled Manufacturing · Global Logistics</span>
          <h1 className="t-h1">
            Manufacturing & distribution built for <em>heavy industry</em>.
          </h1>
          <p className="t-lead">
            Turnkey manufacturing for global OEMs. High-precision 5-axis CNC machining, high-volume injection molding,
            and end-to-end B2B supply chain distribution with zero-defect quality control.
          </p>

          <div className="mf-hero__actions">
            <button className="t-btn t-btn--p" onClick={() => handleRfq()}>
              Request Instant RFQ <ArrowRight size={16} />
            </button>
            <button className="t-btn t-btn--outline" onClick={() => handleRfq()}>
              Download Technical Capabilities PDF
            </button>
          </div>

          {/* Quick RFQ Bar */}
          <div className="mf-rfq-bar">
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
