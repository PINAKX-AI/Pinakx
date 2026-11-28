import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Star,
  X,
} from 'lucide-react'

function scrollToId(id, rootEl) {
  const clean = (id || 'top').replace(/^#/, '')
  const scope = rootEl?.closest('.tpl') || document
  const target = scope.querySelector(`#${CSS.escape(clean)}`) || document.getElementById(clean)
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Mark({ name, small }) {
  return (
    <span className={`t-brand ${small ? 't-brand--sm' : ''}`}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--t-p)" opacity=".18" />
        <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" stroke="var(--t-p)" strokeWidth="1.8" strokeLinejoin="round" />
        <path
          d="M8.5 15.5 12 8l3.5 7.5"
          stroke="var(--t-a)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <b>{name}</b>
    </span>
  )
}

export function TplNav({ brand, links, cta, onCta, className = '', extra }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const normalized = links.map((l) =>
    typeof l === 'string'
      ? { label: l, id: l.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
      : l,
  )

  return (
    <header className={`t-nav ${className}`}>
      <div className="t-wrap t-nav__in">
        <a
          href="#top"
          className="t-nav__brand"
          onClick={(e) => {
            e.preventDefault()
            setActive(0)
            scrollToId('top', e.currentTarget)
          }}
        >
          <Mark name={brand} />
        </a>
        <nav className={`t-nav__links ${open ? 'is-open' : ''}`}>
          {normalized.map((item, i) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              className={active === i ? 'on' : ''}
              onClick={(e) => {
                e.preventDefault()
                setActive(i)
                setOpen(false)
                scrollToId(item.id, e.currentTarget)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="t-nav__right">
          {extra}
          {cta && (
            <button
              type="button"
              className="t-btn t-btn--p t-btn--sm"
              onClick={(e) => {
                if (onCta) onCta()
                else scrollToId('contact', e.currentTarget)
              }}
            >
              {cta}
            </button>
          )}
          <button
            type="button"
            className="t-nav__burger"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function Head({ eyebrow, title, sub, center }) {
  return (
    <div className={`t-head ${center ? 't-head--c' : ''}`}>
      {eyebrow && <span className="t-eyebrow">{eyebrow}</span>}
      <h2 className="t-h2">{title}</h2>
      {sub && <p className="t-lead">{sub}</p>}
    </div>
  )
}

export function TplLogoStrip({ label, items }) {
  return (
    <section className="t-logos">
      <div className="t-wrap t-logos__in">
        <small>{label}</small>
        <div className="t-logos__row">
          {items.map((item) => (
            <span key={item} className="t-logo-pill">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TplAbout({
  id = 'about',
  eyebrow,
  title,
  lead,
  image,
  secondaryImage,
  badgeTitle,
  badgeSub,
  points,
  metrics,
  ctaLabel = 'Talk to Our Team',
  onCta,
}) {
  return (
    <section className="t-sec" id={id}>
      <div className="t-wrap t-about">
        <div className="t-about__media">
          <div className="t-about__photo-main">
            <img src={image} alt={badgeTitle || eyebrow} loading="lazy" />
          </div>
          {secondaryImage && (
            <div className="t-about__photo-sub">
              <img src={secondaryImage} alt="" loading="lazy" />
            </div>
          )}
          {badgeTitle && (
            <div className="t-about__badge t-glass">
              <strong>{badgeTitle}</strong>
              <small>{badgeSub}</small>
            </div>
          )}
        </div>

        <div className="t-about__copy">
          {eyebrow && <span className="t-eyebrow">{eyebrow}</span>}
          <h2 className="t-h2">{title}</h2>
          <p className="t-lead">{lead}</p>
          {points?.length > 0 && (
            <ul className="t-about__points">
              {points.map((pt) => (
                <li key={pt}>
                  <CheckCircle2 size={16} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
          {metrics?.length > 0 && (
            <div className="t-about__metrics">
              {metrics.map(([val, lbl]) => (
                <div key={lbl}>
                  <strong>{val}</strong>
                  <small>{lbl}</small>
                </div>
              ))}
            </div>
          )}
          <div className="t-about__cta">
            <button
              type="button"
              className="t-btn t-btn--p"
              onClick={(e) => (onCta ? onCta() : scrollToId('contact', e.currentTarget))}
            >
              {ctaLabel} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TplTestimonials({ id = 'reviews', eyebrow = 'Customer Stories', title, sub, items }) {
  return (
    <section className="t-sec t-sec--alt" id={id}>
      <div className="t-wrap">
        <Head center eyebrow={eyebrow} title={title} sub={sub} />
        <div className="t-reviews-grid">
          {items.map((item) => (
            <blockquote key={item.name} className="t-review-card t-card-shine">
              <div className="t-review-card__top">
                <span className="t-stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </span>
                {item.tag && <span className="t-review-tag">{item.tag}</span>}
              </div>
              <p className="t-review-quote">“{item.quote}”</p>
              <footer className="t-review-author">
                <span className="t-avatar">
                  {item.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TplFaq({ id = 'faq', eyebrow = 'FAQ', title = 'Common Questions, Answered', sub, items, onAsk }) {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="t-sec" id={id}>
      <div className="t-wrap t-faq-layout">
        <div className="t-faq-intro">
          <Head eyebrow={eyebrow} title={title} sub={sub} />
          <div className="t-faq-help t-glass">
            <strong>Still have questions?</strong>
            <p>Our dedicated team is available Mon – Sat, 9 AM to 9 PM IST.</p>
            <button
              type="button"
              className="t-btn t-btn--o t-btn--sm"
              onClick={(e) => (onAsk ? onAsk() : scrollToId('contact', e.currentTarget))}
            >
              Speak With Us <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="t-faq-list">
          {items.map((item, i) => {
            const isOpen = openIdx === i
            return (
              <div key={item.q} className={`t-faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} />
                </button>
                <div className="t-faq-ans">
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function TplContact({
  id = 'contact',
  eyebrow = 'Get In Touch',
  title = 'Ready to Get Started?',
  sub,
  phone,
  email,
  address,
  hours = 'Mon – Sat · 09:00 AM – 09:00 PM IST',
  topics = ['General Enquiry', 'Request Callback', 'Enterprise / Bulk'],
  ctaLabel = 'Send Enquiry',
}) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  return (
    <section className="t-sec t-sec--alt" id={id}>
      <div className="t-wrap t-contact-grid">
        <div className="t-contact-info">
          <Head eyebrow={eyebrow} title={title} sub={sub} />
          <div className="t-contact-cards">
            <div className="t-contact-tile">
              <span className="t-ico">
                <Phone size={18} />
              </span>
              <div>
                <small>Call / WhatsApp Desk</small>
                <strong>{phone}</strong>
              </div>
            </div>
            <div className="t-contact-tile">
              <span className="t-ico">
                <Mail size={18} />
              </span>
              <div>
                <small>Official Email</small>
                <strong>{email}</strong>
              </div>
            </div>
            <div className="t-contact-tile">
              <span className="t-ico">
                <MapPin size={18} />
              </span>
              <div>
                <small>Headquarters</small>
                <strong>{address}</strong>
              </div>
            </div>
            <div className="t-contact-tile">
              <span className="t-ico">
                <Clock size={18} />
              </span>
              <div>
                <small>Operating Hours</small>
                <strong>{hours}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="t-contact-box t-glass">
          {sent ? (
            <div className="t-modal-success">
              <CheckCircle2 size={46} className="t-success-icon" />
              <h3>Enquiry Received!</h3>
              <p>
                Thank you{name ? `, ${name}` : ''}. Our team will respond via call and email within 2 business hours.
              </p>
              <button type="button" className="t-btn t-btn--o t-btn--sm" onClick={() => setSent(false)}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              className="t-modal-form"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <h3>Send Us a Message</h3>
              <div className="t-form-row">
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    placeholder="e.g. Aarav Mehta"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Phone / WhatsApp</span>
                  <input type="tel" placeholder="+91 98765 43210" defaultValue="+91 98201 44510" required />
                </label>
              </div>
              <div className="t-form-row">
                <label>
                  <span>Email Address</span>
                  <input type="email" placeholder="you@company.in" defaultValue="founder@startup.in" required />
                </label>
                <label>
                  <span>Enquiry Topic</span>
                  <select defaultValue={topics[0]}>
                    {topics.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                <span>Your Message</span>
                <textarea rows={3} placeholder="Tell us what you are looking for..." required />
              </label>
              <button type="submit" className="t-btn t-btn--p" style={{ width: '100%' }}>
                {ctaLabel} <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function TplFooter({ brand, blurb, cols, note, newsletterLabel = 'Get launch offers & product updates' }) {
  const [subbed, setSubbed] = useState(false)
  const [mail, setMail] = useState('')

  return (
    <footer className="t-footer">
      <div className="t-wrap t-footer__news">
        <div>
          <strong>{brand} Dispatch</strong>
          <small>{newsletterLabel}</small>
        </div>
        {subbed ? (
          <span className="t-footer__sub-ok">
            <CheckCircle2 size={16} /> Subscribed! Watch your inbox.
          </span>
        ) : (
          <form
            className="t-footer__form"
            onSubmit={(e) => {
              e.preventDefault()
              setSubbed(true)
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email..."
              aria-label="Newsletter email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
            />
            <button type="submit" className="t-btn t-btn--p t-btn--sm">
              Subscribe
            </button>
          </form>
        )}
      </div>

      <div className="t-wrap t-footer__grid">
        <div>
          <Mark name={brand} />
          <p>{blurb}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3>{c.title}</h3>
            <ul>
              {c.items.map((item) => {
                const label = typeof item === 'string' ? item : item.label
                const id = typeof item === 'string' ? 'top' : item.id
                return (
                  <li key={label}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToId(id, e.currentTarget)
                      }}
                    >
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="t-wrap t-footer__bar">
        <span>{note}</span>
        <span>Privacy · Terms · Refund Policy</span>
      </div>
    </footer>
  )
}
