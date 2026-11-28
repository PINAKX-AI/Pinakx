import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building,
  CheckCircle2,
  Download,
  GraduationCap,
  Library,
  School,
  Search,
  X,
} from 'lucide-react'
import { Head, TplAbout, TplContact, TplFaq, TplFooter, TplNav, TplTestimonials, TplHeroMedia } from './parts.jsx'
import { useTemplateCustomizer } from './customizerContext.jsx'

const programs = [
  {
    id: 1,
    title: 'B.Tech in Artificial Intelligence & Robotics',
    stream: 'Engineering',
    level: 'Undergraduate',
    duration: '4 Years · Full Time',
    intake: '120 Seats',
    fee: '₹1,95,000 / year',
    highlight: 'Includes 1-year Industry Co-op',
  },
  {
    id: 2,
    title: 'Master of Business Administration (Global MBA)',
    stream: 'Management',
    level: 'Postgraduate',
    duration: '2 Years · Dual Specialisation',
    intake: '60 Seats',
    fee: '₹2,80,000 / year',
    highlight: 'Top 10 B-School in India',
  },
  {
    id: 3,
    title: 'M.Sc in Applied Data Science & Cloud Computing',
    stream: 'Engineering',
    level: 'Postgraduate',
    duration: '2 Years · Research Focus',
    intake: '45 Seats',
    fee: '₹1,50,000 / year',
    highlight: 'AWS & Google Cloud Certified Labs',
  },
  {
    id: 4,
    title: 'B.Sc in Biotechnology & Bioinformatics',
    stream: 'Sciences',
    level: 'Undergraduate',
    duration: '3 Years · Lab Intensive',
    intake: '80 Seats',
    fee: '₹1,20,000 / year',
    highlight: 'Genomic Sequencing Center',
  },
  {
    id: 5,
    title: 'Executive Diploma in Digital Business & AI Leadership',
    stream: 'Management',
    level: 'Executive',
    duration: '1 Year · Weekend Hybrid',
    intake: '40 Seats',
    fee: '₹1,75,000 / year',
    highlight: 'For Working Professionals',
  },
  {
    id: 6,
    title: 'B.Des in Interaction Design & Human Computer Interface',
    stream: 'Design',
    level: 'Undergraduate',
    duration: '4 Years · Studio Based',
    intake: '60 Seats',
    fee: '₹1,85,000 / year',
    highlight: 'Design Innovation Incubator',
  },
]

export default function Education() {
  const customizer = useTemplateCustomizer()
  const isEditing = customizer?.isEditMode
  const [filter, setFilter] = useState('All')
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquirySent, setInquirySent] = useState(false)
  const [selectedProg, setSelectedProg] = useState('B.Tech in Artificial Intelligence & Robotics')

  const shown = filter === 'All' ? programs : programs.filter((p) => p.stream === filter)

  const handleInquire = (progTitle) => {
    if (progTitle) setSelectedProg(progTitle)
    setInquiryOpen(true)
    setInquirySent(false)
  }

  const submitInquiry = (e) => {
    e.preventDefault()
    setInquirySent(true)
  }

  return (
    <div className="ed" id="top">
      {/* Notice Ribbon */}
      <div className="ed-ribbon">
        <div className="t-wrap ed-ribbon__in">
          <span>
            <School size={14} /> Admissions Open for <strong>Academic Year 2026-27</strong> · Merit Scholarships up to
            100% Available
          </span>
          <span className="ed-accred">
            <Award size={13} /> NAAC A++ & NBA Accredited
          </span>
        </div>
      </div>

      <TplNav
        brand="EduSphere Academy"
        links={['Home', 'Programs', 'Admissions', 'Faculty', 'Placements', 'Contact']}
        cta="Apply for 2026"
        extra={
          <button type="button" className="t-btn t-btn--o t-btn--sm ed-nav-btn" onClick={() => handleInquire()}>
            <Download size={14} /> Prospectus
          </button>
        }
      />

      {/* Hero with Sunlit Smart Campus Photography */}
      <section className="ed-hero t-hero-photo t-hero-photo--airy">
        <TplHeroMedia defaultImage="/tpl-bg/education.jpg" />
        <div className="t-hero-scrim" aria-hidden="true" />
        <div className="t-aurora" aria-hidden="true" />

        <div className="t-wrap ed-hero__in">
          <span className="t-eyebrow">
            {customizer?.customData?.heroEyebrow || 'Pioneering Knowledge & Global Innovation'}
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
              <>Empowering future leaders, thinkers &amp; <em>innovators</em>.</>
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
              'Experience world-class higher education with research-led curricula, high-tech campus infrastructure, and unmatched global placement records.'}
          </p>

          <div className="ed-hero__actions">
            <button type="button" className="t-btn t-btn--p" onClick={() => handleInquire()}>
              Start Your Application <ArrowRight size={16} />
            </button>
            <button type="button" className="t-btn t-btn--o" onClick={() => handleInquire()}>
              Download Prospectus 2026
            </button>
          </div>

          {/* Quick Search */}
          <div className="ed-search-bar t-glass t-glow-border">
            <div className="ed-search-group">
              <label>Academic Level</label>
              <select defaultValue="Undergraduate">
                <option>Undergraduate Programs</option>
                <option>Postgraduate Degrees</option>
                <option>Executive Diplomas</option>
                <option>Doctoral / Ph.D.</option>
              </select>
            </div>
            <div className="ed-search-group">
              <label>Specialisation</label>
              <select defaultValue="AI">
                <option>Artificial Intelligence & Computer Science</option>
                <option>Business Administration & FinTech</option>
                <option>Biotechnology & Life Sciences</option>
                <option>Interaction & Product Design</option>
              </select>
            </div>
            <button className="t-btn t-btn--p ed-search-btn" onClick={() => handleInquire()}>
              <Search size={16} /> Find Programs
            </button>
          </div>
        </div>
      </section>

      {/* Key Numbers / Stats */}
      <section className="ed-stats">
        <div className="t-wrap ed-stats__grid">
          {[
            ['98.4%', 'Placement Record', 'Consistent top-tier campus recruiting'],
            ['₹45 LPA', 'Highest Package', 'International placement offers'],
            ['500+', 'Corporate Recruiters', 'Google, Microsoft, Tata, Amazon'],
            ['15,000+', 'Global Alumni', 'Leaders across 40+ countries'],
          ].map(([n, l, sub]) => (
            <div key={l} className="ed-stat-box">
              <strong>{n}</strong>
              <span>{l}</span>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Explorer */}
      <section className="t-sec t-sec--alt">
        <div className="t-wrap">
          <div className="ed-filter-row">
            <Head
              eyebrow="Curricula & Degrees"
              title="Explore Future-Ready Programs"
              sub="Rigorous degree programs co-designed with leading tech companies and global research councils."
            />
            <div className="ed-chips" role="tablist">
              {['All', 'Engineering', 'Management', 'Sciences', 'Design'].map((tab) => (
                <button
                  key={tab}
                  className={`ed-chip ${filter === tab ? 'on' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="ed-prog-grid">
            {shown.map((p) => (
              <div key={p.id} className="ed-prog-card">
                <div className="ed-prog-head">
                  <span className="ed-stream-tag">{p.stream}</span>
                  <span className="ed-level-tag">{p.level}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="ed-highlight-badge">{p.highlight}</p>
                <div className="ed-prog-meta">
                  <div>
                    <small>Duration</small>
                    <span>{p.duration}</span>
                  </div>
                  <div>
                    <small>Annual Tuition</small>
                    <span>{p.fee}</span>
                  </div>
                </div>
                <div className="ed-prog-footer">
                  <span className="ed-intake">{p.intake}</span>
                  <button className="t-btn t-btn--p t-btn--sm" onClick={() => handleInquire(p.title)}>
                    Apply Now <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Life Pillars */}
      <section className="t-sec">
        <div className="t-wrap">
          <Head
            center
            eyebrow="Campus Life"
            title="A 120-Acre Smart Eco-Campus"
            sub="Immersive academic environments designed for collaborative research, athletics, and creative pursuits."
          />
          <div className="ed-pillars-grid">
            {[
              [
                Building,
                'Advanced Computing & AI Center',
                'Supercomputing clusters, quantum computing testbeds, and GPU neural network labs.',
              ],
              [
                Library,
                'Centenary Digital Library',
                'Over 250,000 volumes, 50,000+ IEEE/Nature journal access, and 24/7 collaborative study pods.',
              ],
              [
                Briefcase,
                'Incubation & Startup Hub',
                'Seed capital grants up to ₹25 Lakhs, venture mentoring, and patent filing assistance.',
              ],
              [
                GraduationCap,
                'Global University Exchange',
                'Semester abroad partnerships with top universities in USA, Germany, Singapore, and the UK.',
              ],
            ].map(([Icon, title, desc]) => (
              <div key={title} className="ed-pillar-card">
                <span className="ed-pillar-icon">
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Application Modal */}
      {inquiryOpen && (
        <div className="ed-modal-overlay" onClick={() => setInquiryOpen(false)}>
          <div className="ed-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ed-modal-header">
              <div>
                <h3>Admissions 2026 Application</h3>
                <small>Apply for {selectedProg}</small>
              </div>
              <button className="ed-close-btn" onClick={() => setInquiryOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {inquirySent ? (
              <div className="ed-modal-success">
                <CheckCircle2 size={48} className="ed-success-icon" />
                <h4>Application Inquiry Received!</h4>
                <p>
                  Thank you for your interest in <strong>{selectedProg}</strong>. Your prospectus link and scholarship
                  eligibility kit have been sent to your email.
                </p>
                <button className="t-btn t-btn--p" onClick={() => setInquiryOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitInquiry} className="ed-form">
                <label>
                  <span>Student Full Name</span>
                  <input type="text" placeholder="e.g. Ananya Deshmukh" defaultValue="Ananya Deshmukh" required />
                </label>
                <div className="ed-form__row">
                  <label>
                    <span>Email Address</span>
                    <input type="email" placeholder="student@example.com" defaultValue="ananya.d@gmail.com" required />
                  </label>
                  <label>
                    <span>Mobile Phone</span>
                    <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98450 12345" required />
                  </label>
                </div>
                <label>
                  <span>Select Desired Program</span>
                  <select value={selectedProg} onChange={(e) => setSelectedProg(e.target.value)}>
                    {programs.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="t-btn t-btn--p" style={{ width: '100%', marginTop: '12px' }}>
                  Submit Application & Download Prospectus
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <TplAbout
        id="about"
        eyebrow="Our Legacy"
        title="Two Decades of Academic Excellence"
        lead="Founded in 2004, EduSphere Academy has grown from a single-campus engineering institute to a multi-disciplinary university serving 8,000+ students across technology, management, sciences, and design disciplines — with a singular focus: producing industry-ready graduates."
        image="/tpl-bg/education.jpg"
        secondaryImage="/tpl-bg/edu_2.jpg"
        badgeTitle="NAAC A++"
        badgeSub="Highest Accreditation"
        points={[
          'Research partnerships with IIT Delhi, IISC Bengaluru, and Stanford University',
          '42 patents filed by student-faculty teams in the last 3 years',
          'Industry advisory board comprising CXOs from 25 Fortune 500 companies',
          '₹25 Lakh seed grants available for student startups through our incubator',
        ]}
        metrics={[
          ['8K+', 'Active Students'],
          ['98.4%', 'Placement Rate'],
          ['500+', 'Recruiters'],
          ['40+', 'Countries'],
        ]}
        ctaLabel="Apply for 2026"
      />

      <TplTestimonials
        eyebrow="Student Success Stories"
        title="Voices from Our Alumni Community"
        sub="Hear from graduates who turned their EduSphere education into real-world impact across technology, finance, and entrepreneurship."
        items={[
          {
            name: 'Ananya Deshmukh',
            role: 'Software Engineer at Google · B.Tech 2024',
            tag: 'Placed at Google',
            quote: 'EduSphere\'s AI & Robotics program gave me the depth I needed to crack Google\'s interview. The faculty pushed us to build, not just study. Best decision of my life.',
          },
          {
            name: 'Vikram Patel',
            role: 'Founder, HealthAI Startup · MBA 2023',
            tag: 'Entrepreneur',
            quote: 'The incubator at EduSphere is where HealthAI was born. Access to mentors, seed funding, and a co-founder through the program made it all possible.',
          },
          {
            name: 'Riya Krishnamurthy',
            role: 'Investment Analyst at Goldman Sachs · MBA FinTech 2024',
            tag: 'Finance Track',
            quote: 'The dual specialisation in Finance and Technology set me apart in every interview. Goldman was specifically interested in students from EduSphere\'s FinTech cohort.',
          },
          {
            name: 'Sahil Mehrotra',
            role: 'UX Lead at Flipkart · B.Des 2023',
            tag: 'Design Alumni',
            quote: 'The design studio culture here is unlike any other institution. Real client briefs, studio critiques, and a faculty that has actually worked at Zomato and Swiggy.',
          },
          {
            name: 'Dr. Preethi Suresh',
            role: 'Research Scientist at DRDO · M.Sc Biotech 2022',
            tag: 'Research Scholar',
            quote: 'Genomic sequencing access and CSIR-funded research projects made my M.Sc. thesis publication-worthy. EduSphere gives you lab hours that most institutions only talk about.',
          },
          {
            name: 'Kabir Sharma',
            role: 'Product Manager at Microsoft · B.Tech 2023',
            tag: 'Industry Placed',
            quote: 'The semester exchange at TU Munich opened doors I never imagined. EduSphere\'s global network is real — my placement offer came through a faculty referral.',
          },
        ]}
      />

      <TplFaq
        eyebrow="Admissions FAQ"
        title="Your Questions, Answered"
        sub="Everything you need to know before applying for Academic Year 2026-27."
        items={[
          { q: 'What are the eligibility criteria for B.Tech admission?', a: 'Candidates must have passed 10+2 with Physics, Chemistry, and Mathematics with a minimum of 60% aggregate. Valid JEE Main score is accepted. Direct lateral entry for diploma holders into 2nd year is also available.' },
          { q: 'Is hostel accommodation available for outstation students?', a: 'Yes. We have separate air-conditioned hostels for boys and girls with 24/7 security, biometric access, cafeteria, and high-speed internet. Hostel fee ranges from ₹80,000 – ₹1,20,000 per year depending on room type.' },
          { q: 'What scholarships are available?', a: 'We offer merit scholarships of 25%, 50%, and 100% tuition fee waivers for top JEE/CAT/NEET scorers. Additionally, need-based scholarships and EduSphere Alumni Trust grants are available through a separate application.' },
          { q: 'What is the placement process and when does it begin?', a: 'Placement preparation begins in the 2nd year with aptitude training, mock interviews, and resume building. Campus recruitment season runs from August to March, with top companies visiting between October and December.' },
          { q: 'Can I pursue an MBA after B.Tech from EduSphere?', a: 'Yes! Our integrated B.Tech + MBA (5-year) programme is available. Alternatively, B.Tech graduates can directly apply to EduSphere MBA with a 20% tuition concession as alumni applicants.' },
          { q: 'Are there part-time or online degree programmes?', a: 'We offer weekend hybrid Executive Diploma programmes for working professionals (1-year duration). Fully online degrees are not available currently, though blended learning options are under development.' },
          { q: 'What is the application and counselling timeline?', a: 'Online applications open in January each year. Merit list announcement happens in June. Admission counselling and fee payment window runs July–August. For MBA, our own entrance test (ESMAT) is conducted in April.' },
        ]}
      />

      <TplContact
        eyebrow="Admissions Office"
        title="Start Your EduSphere Journey"
        sub="Talk to our admissions counsellors for programme guidance, scholarship eligibility checks, and campus visit bookings."
        phone="+91 (800) 433-7673"
        email="admissions@edusphere.edu.in"
        address="EduSphere Academy, Knowledge Park, Sector 62, Noida, Uttar Pradesh 201309"
        hours="Mon – Sat · 09:00 AM – 06:00 PM IST"
        topics={['Programme Enquiry', 'Scholarship Application', 'Campus Visit', 'Industry Partnership']}
        ctaLabel="Send Enquiry"
      />

      <TplFooter
        brand="EduSphere Academy"
        blurb="A premier multi-disciplinary institute empowering students through academic rigor, cutting-edge technology, and global industry integration."
        cols={[
          { title: 'Programs', items: ['Undergraduate', 'Postgraduate', 'Executive MBAs', 'Doctoral Studies'] },
          { title: 'Admissions', items: ['How to Apply', 'Scholarships', 'Tuition Fees', 'Campus Visits'] },
          { title: 'Campus', items: ['Innovation Labs', 'Placements', 'Hostel Facilities', 'Alumni Network'] },
        ]}
        note="© 2026 EduSphere Academy of Higher Education. All rights reserved."
      />
    </div>
  )
}
