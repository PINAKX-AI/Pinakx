import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  HeartPulse,
  Microscope,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
  UserCheck,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const departments = [
  {
    id: 'cardio',
    name: 'Cardiology',
    desc: 'Advanced cardiac care, angioplasty & non-invasive diagnostic heart monitoring.',
    icon: HeartPulse,
    cases: '14,000+ Treated',
  },
  {
    id: 'neuro',
    name: 'Neurology & Spine',
    desc: 'Comprehensive neuro-surgery, stroke management and spine rehabilitation.',
    icon: Activity,
    cases: '8,500+ Surgeries',
  },
  {
    id: 'ortho',
    name: 'Orthopedics',
    desc: 'Robotic joint replacement, sports injury recovery and trauma reconstruction.',
    icon: ShieldCheck,
    cases: '12,200+ Procedures',
  },
  {
    id: 'pedia',
    name: 'Pediatrics & Neonatal',
    desc: '24/7 NICU, developmental pediatrics and adolescent wellness care.',
    icon: UserCheck,
    cases: '20,000+ Happy Kids',
  },
  {
    id: 'diag',
    name: 'Diagnostic Pathology',
    desc: 'Automated high-throughput labs, 3T MRI, 128-slice CT and genetic testing.',
    icon: Microscope,
    cases: '95,000+ Reports',
  },
  {
    id: 'general',
    name: 'General & Internal Care',
    desc: 'Preventive health checkups, chronic disease management and geriatric medicine.',
    icon: Stethoscope,
    cases: '35,000+ Consults',
  },
]

const doctors = [
  {
    name: 'Dr. Arvind Mehta',
    role: 'Chief Cardiologist',
    deg: 'MBBS, MD, DM (Cardio), FACC',
    exp: '18+ Years Exp',
    rating: 4.9,
    reviews: 340,
    slot: 'Available Today',
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'Senior Neurologist',
    deg: 'MBBS, MD (Med), DM (Neuro)',
    exp: '14+ Years Exp',
    rating: 4.9,
    reviews: 290,
    slot: 'Available Tomorrow',
  },
  {
    name: 'Dr. Rajesh Iyer',
    role: 'Orthopedic & Joint Surgeon',
    deg: 'MS (Ortho), MCh, FRCS (Glasgow)',
    exp: '20+ Years Exp',
    rating: 4.8,
    reviews: 420,
    slot: 'Available Today',
  },
  {
    name: 'Dr. Ananya Sen',
    role: 'Lead Pediatric Specialist',
    deg: 'MBBS, MD (Pediatrics), DCH',
    exp: '12+ Years Exp',
    rating: 5.0,
    reviews: 510,
    slot: 'Available Today',
  },
]

export default function Healthcare() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [selectedDept, setSelectedDept] = useState('cardio')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [booked, setBooked] = useState(false)
  const [docName, setDocName] = useState('Dr. Arvind Mehta')

  const handleBook = (name) => {
    if (name) setDocName(name)
    setBookingOpen(true)
    setBooked(false)
  }

  const submitBooking = (e) => {
    e.preventDefault()
    setBooked(true)
  }

  return (
    <div className="hc" id="top">
      {/* Top emergency announcement bar */}
      <div className="hc-emergency-bar">
        <div className="t-wrap hc-emergency-bar__in">
          <span>
            <Phone size={14} /> 24/7 Emergency & Ambulance Hotline: <strong>+91 (800) 456-7890</strong>
          </span>
          <span className="hc-cert-pill">
            <Award size={13} /> NABH & JCI Accredited Hospital
          </span>
        </div>
      </div>

      <TplNav
        brand="CarePulse Health"
        links={['Home', 'Departments', 'Specialists', 'Health Packages', 'Contact']}
        cta="Book Appointment"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm hc-nav-hotline" onClick={() => handleBook()}>
            <Calendar size={14} /> Schedule Visit
          </button>
        }
      />

      {/* Hero Section with Modern Clinic Photography */}
      <section className="hc-hero t-hero-photo t-hero-photo--airy">
        <TplHeroMedia defaultImage="/tpl-bg/healthcare.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap hc-hero__grid">
          <div className="hc-hero__copy">
            <span className="t-eyebrow">
              {customizer?.customData?.heroEyebrow || 'Excellence in Compassionate Care'}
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
                <>World-class healthcare for you and <em>your family</em>.</>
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
                'Consult India\'s top medical specialists with same-day appointments, state-of-the-art diagnostic labs, and 24/7 dedicated trauma care.'}
            </p>

            <div className="hc-quick-actions">
              <button type="button" className="t-btn t-btn--p" onClick={() => handleBook()}>
                Book In-Clinic Visit <ArrowRight size={16} />
              </button>
              <button type="button" className="t-btn t-btn--o" onClick={() => handleBook()}>
                Video Consultation
              </button>
            </div>

            <div className="hc-hero__trust">
              <div>
                <strong>50,000+</strong>
                <small>Patients Treated</small>
              </div>
              <div className="hc-sep" />
              <div>
                <strong>120+</strong>
                <small>Specialist Doctors</small>
              </div>
              <div className="hc-sep" />
              <div>
                <strong>99.4%</strong>
                <small>Recovery Satisfaction</small>
              </div>
            </div>
          </div>

          {/* Quick Appointment Card */}
          <div className="hc-hero__card t-glass t-glow-border">
            <div className="hc-card-header">
              <span className="hc-badge">Instant Booking</span>
              <h3>Quick Appointment</h3>
              <p>Skip the waiting room — pick your specialist and time slot.</p>
            </div>
            <form className="hc-form" onSubmit={submitBooking}>
              <label>
                <span>Department</span>
                <select
                  value={selectedDept}
                  onChange={(e) => {
                    setSelectedDept(e.target.value)
                    const d = doctors.find((x) => x.role.toLowerCase().includes(e.target.value))
                    if (d) setDocName(d.name)
                  }}
                >
                  <option value="cardio">Cardiology (Heart)</option>
                  <option value="neuro">Neurology (Brain & Spine)</option>
                  <option value="ortho">Orthopedics (Joint & Bone)</option>
                  <option value="pedia">Pediatrics (Child Health)</option>
                  <option value="general">Internal Medicine</option>
                </select>
              </label>

              <label>
                <span>Select Specialist</span>
                <select value={docName} onChange={(e) => setDocName(e.target.value)}>
                  {doctors.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name} — {d.role}
                    </option>
                  ))}
                </select>
              </label>

              <div className="hc-form__row">
                <label>
                  <span>Preferred Date</span>
                  <input type="date" defaultValue="2026-11-20" required />
                </label>
                <label>
                  <span>Preferred Slot</span>
                  <select defaultValue="morning">
                    <option value="morning">Morning (10:00 - 13:00)</option>
                    <option value="afternoon">Afternoon (14:00 - 17:00)</option>
                    <option value="evening">Evening (18:00 - 20:30)</option>
                  </select>
                </label>
              </div>

              <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '6px' }}>
                Confirm Appointment Slot
              </button>
            </form>
            {booked && (
              <div className="hc-alert-success">
                <CheckCircle2 size={16} /> Appointment booked with {docName}! Reference: #CP-8491
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Pills */}
      <section className="hc-pills-sec">
        <div className="t-wrap hc-pills-grid">
          {[
            ['24/7 Pharmacy', 'Doorstep delivery in 30 mins', Clock],
            ['Home Sample Collection', 'Reports delivered digitally in 6 hours', Microscope],
            ['Cashless Insurance', 'Partnered with 40+ TPA & insurers', ShieldCheck],
            ['Expert Second Opinion', 'Consult international faculty online', Award],
          ].map(([t, sub, Icon]) => (
            <div key={t} className="hc-pill-card">
              <span className="hc-pill-icon">
                <Icon size={20} />
              </span>
              <div>
                <strong>{t}</strong>
                <small>{sub}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departments Grid */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Specialised Care"
            title="Centres of Clinical Excellence"
            sub="Dedicated institutes equipped with world-class medical technology and specialized intensive care units."
          />
          <div className="hc-dept-grid">
            {departments.map((d) => {
              const Icon = d.icon
              return (
                <div key={d.id} className="hc-dept-card">
                  <div className="hc-dept-top">
                    <span className="hc-dept-icon">
                      <Icon size={24} />
                    </span>
                    <span className="hc-dept-cases">{d.cases}</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p>{d.desc}</p>
                  <button className="hc-link-btn" onClick={() => handleBook(doctors[0].name)}>
                    Explore Department <ArrowRight size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Senior Specialists Directory */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Our Medical Team"
            title="Consult Renowned Medical Specialists"
            sub="Our doctors are fellows of top international medical colleges, bringing decades of clinical precision."
          />
          <div className="hc-doc-grid">
            {doctors.map((d) => (
              <div key={d.name} className="hc-doc-card">
                <div className="hc-doc-avatar">
                  <span>{d.name.replace('Dr. ', '').split(' ').map((x) => x[0]).join('')}</span>
                  <em className="hc-slot-badge">{d.slot}</em>
                </div>
                <div className="hc-doc-info">
                  <div className="hc-doc-rating">
                    <Star size={14} fill="currentColor" /> {d.rating} <span>({d.reviews} reviews)</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p className="hc-doc-role">{d.role}</p>
                  <small className="hc-doc-deg">{d.deg}</small>
                  <div className="hc-doc-footer">
                    <span>{d.exp}</span>
                    <button className="t-btn t-btn--p t-btn--sm" onClick={() => handleBook(d.name)}>
                      Book Consult
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Modal Booking */}
      {bookingOpen && (
        <div className="hc-modal-overlay" onClick={() => setBookingOpen(false)}>
          <div className="hc-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="hc-modal-header">
              <div>
                <h3>Book Appointment with {docName}</h3>
                <small>Select your preferred slot & enter patient contact</small>
              </div>
              <button className="hc-close-btn" onClick={() => setBookingOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {booked ? (
              <div className="hc-modal-success">
                <CheckCircle2 size={48} className="hc-success-icon" />
                <h4>Consultation Confirmed!</h4>
                <p>
                  Your appointment with <strong>{docName}</strong> is reserved. A confirmation SMS with consultation
                  token #CP-9102 has been sent.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setBookingOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitBooking} className="hc-form">
                <label>
                  <span>Patient Full Name</span>
                  <input type="text" placeholder="e.g. Ramesh Kulkarni" required defaultValue="Sanjay Patel" />
                </label>
                <label>
                  <span>Phone Number</span>
                  <input type="tel" placeholder="+91 98765 43210" required defaultValue="+91 98201 54321" />
                </label>
                <div className="hc-form__row">
                  <label>
                    <span>Date</span>
                    <input type="date" defaultValue="2026-11-21" required />
                  </label>
                  <label>
                    <span>Time Slot</span>
                    <select defaultValue="11:30 AM">
                      <option>10:30 AM</option>
                      <option>11:30 AM</option>
                      <option>03:00 PM</option>
                      <option>06:30 PM</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '12px' }}>
                  Reserve Consultation Slot
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Our Legacy"
        title="A Decade of Healing, Innovation & Trust"
        lead="CarePulse Hospital was established in 2014 with a single mission: bring tertiary-level medical care accessible to every Indian family. With 500+ beds, 42 OTs, and 120 specialists across 18 departments, we are today among India's fastest-growing healthcare networks."
        image="/tpl-bg/healthcare.jpg"
        secondaryImage="/tpl-bg/healthcare.jpg"
        badgeTitle="99.4%"
        badgeSub="Recovery Satisfaction"
        points={[
          'NABH & JCI dual-accredited — the highest international hospital quality standards',
          'Fully paperless digital health records with AI-assisted diagnostics since 2021',
          '24/7 trauma and emergency centre with 8 ICU beds reserved exclusively for critical care',
          'Cashless treatment with 40+ insurance TPA networks and Ayushman Bharat empanelled',
        ]}
        metrics={[
          ['50K+', 'Patients Treated'],
          ['120+', 'Specialists'],
          ['18', 'Departments'],
          ['24/7', 'Emergency Care'],
        ]}
        ctaLabel="Book Appointment"
      />

      <TplTestimonials
        eyebrow="Patient Stories"
        title="Recovery Stories That Inspire"
        sub="From complex cardiac surgeries to routine wellness checkups — thousands of patients trust CarePulse for compassionate, world-class medical care."
        items={[
          {
            name: 'Ramesh Kulkarni',
            role: 'Cardiac Patient · Mumbai',
            tag: 'Heart Surgery',
            quote: 'Dr. Mehta performed my triple bypass when everyone else gave up hope. The ICU team at CarePulse is extraordinary. I am back playing cricket at 58 years old.',
          },
          {
            name: 'Sunita Verma',
            role: 'Patient & Mother · Pune',
            tag: 'Pediatric Care',
            quote: 'My son had a complex neonatal condition. The NICU team at CarePulse was available 24/7, explained everything clearly, and gave us our miracle. Forever grateful.',
          },
          {
            name: 'Arun Nambiar',
            role: 'Orthopaedic Patient · Kochi',
            tag: 'Robotic Surgery',
            quote: 'Dr. Iyer\'s robotic knee replacement surgery was flawless. I was walking within 48 hours and discharged in 4 days. The physiotherapy team was world-class.',
          },
          {
            name: 'Meera Sharma',
            role: 'Cancer Survivor · Delhi',
            tag: 'Oncology',
            quote: 'The oncology team at CarePulse caught my Stage 2 breast cancer in a routine checkup package. Early detection saved my life. I cannot thank them enough.',
          },
          {
            name: 'Suresh Patel',
            role: 'Diabetes Management Patient · Ahmedabad',
            tag: 'Chronic Care',
            quote: 'The diabetic care programme has helped me reduce my HbA1c from 9.2 to 6.4 in 8 months. The team is highly professional and genuinely invested in my health.',
          },
          {
            name: 'Priya Krishnan',
            role: 'Neurology Patient · Chennai',
            tag: 'Neurology',
            quote: 'Dr. Sharma diagnosed my MS condition when 3 previous hospitals missed it. The specialised neurology team at CarePulse is truly on a different level.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Patient Support"
        title="Common Questions Answered"
        sub="Everything you need to know about appointments, insurance, and our services at CarePulse."
        items={[
          { q: 'How do I book an appointment with a specialist?', a: 'You can book online through our website, call our helpline at +91 (800) 456-7890, or walk in directly. For urgent cases, our emergency desk is available 24/7 and triage is done within 10 minutes of arrival.' },
          { q: 'Does CarePulse accept cashless insurance?', a: 'Yes. We are empanelled with 40+ insurance TPA networks including Star Health, New India, ICICI Lombard, and Medi-Assist. Ayushman Bharat (PMJAY) is also accepted for eligible patients.' },
          { q: 'What specialties offer video consultation?', a: 'Video consultations are available for Internal Medicine, Dermatology, Psychiatry, Dietetics, Paediatrics (non-emergency), and follow-up consultations for existing CarePulse patients.' },
          { q: 'What is included in the preventive health checkup packages?', a: 'Our packages range from ₹1,499 (Basic 35-test panel) to ₹9,999 (Executive full-body including 3T MRI, cardiac stress test, and oncology markers). All packages include a physician consultation to interpret results.' },
          { q: 'How quickly are diagnostic reports available?', a: 'Most routine blood and urine reports are available within 4–6 hours. Radiology reports (X-ray, MRI, CT) are ready in 2–24 hours depending on complexity. Genetic and specialised histopathology reports take 5–7 working days.' },
          { q: 'Is 24-hour pharmacy available on-site?', a: 'Yes. Our 24/7 in-house pharmacy stocks over 10,000 formulations. Emergency prescriptions by CarePulse doctors are dispensed immediately. We also offer doorstep delivery in Mumbai and Pune within 60 minutes.' },
          { q: 'How do I access my health records?', a: 'All CarePulse patients get access to our MyCare digital health portal. Lab reports, discharge summaries, prescriptions, and imaging are available on the app within 2 hours of test completion.' },
        ]}
      />

      <TplContact
        eyebrow="Reach CarePulse"
        title="We Are Here to Help"
        sub="For appointment bookings, insurance pre-authorization, second opinions, or general medical queries — our team is available 7 days a week."
        phone="+91 (800) 456-7890"
        email="care@carepulse.in"
        address="CarePulse Hospital & Research Centre, Hiranandani Gardens, Powai, Mumbai 400076"
        hours="Mon – Sun · 24 hours · 7 days (Emergency always open)"
        topics={['Book Appointment', 'Insurance Query', 'Second Opinion', 'Corporate Wellness']}
        ctaLabel="Send Message"
      />

      <TplFooter
        brand="CarePulse Health"
        blurb="Leading multi-specialty healthcare institution delivering advanced surgical care, emergency trauma, and patient wellness across India."
        cols={[
          { title: 'Departments', items: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Diagnostics'] },
          { title: 'Patients', items: ['Book Appointment', 'Find Doctor', 'Patient Portal', 'Health Checkups'] },
          { title: 'Hospital', items: ['About Us', 'Accreditations', 'Emergency 24x7', 'Contact Us'] },
        ]}
        note="© 2026 CarePulse Hospital & Research Center. All rights reserved."
      />
    </div>
  )
}
