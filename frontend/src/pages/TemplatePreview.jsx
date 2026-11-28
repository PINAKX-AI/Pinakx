import { useState } from 'react'
import { Navigate, useParams, useSearchParams, useViewTransitionState } from 'react-router-dom'
import { Link } from '../components/Link.jsx'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Monitor,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
} from 'lucide-react'
import { TemplateView } from '../templates/index.jsx'
import { TeaserCard } from '../components/Cards.jsx'
import { Reveal } from '../components/ui.jsx'
import { getPalette, getTemplate, palettes, templates } from '../data/templates.js'
import { withSwapTransition } from '../transitions.js'
import {
  TemplateCustomizerProvider,
  useTemplateCustomizer,
} from '../templates/customizerContext.jsx'
import TemplateCustomizerDrawer from '../components/TemplateCustomizerDrawer.jsx'

const devices = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: 1240 },
  { id: 'tablet', label: 'Tablet', icon: Tablet, width: 768 },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 390 },
]

function TemplatePreviewInner({ template: t }) {
  const [params, setParams] = useSearchParams()
  const [device, setDevice] = useState('desktop')
  const transitioning = useViewTransitionState(`/templates/${t.id}`)
  const customizer = useTemplateCustomizer()

  const { isEditMode, setIsEditMode, setDrawerOpen, resetToDefaults, customData } = customizer

  const palette = getPalette(params.get('palette') || t.palette).id
  const rawMode = params.get('mode')
  const mode = rawMode === 'dark' || rawMode === 'light' ? rawMode : t.mode

  // Palette / mode changes cross-fade the whole preview instead of snapping (View Transitions, where supported).
  const update = (patch) =>
    withSwapTransition(() => setParams({ palette, mode, ...patch }, { replace: true, viewTransition: true }))
  const dev = devices.find((d) => d.id === device)
  const chosen = getPalette(palette)

  const effectiveBrand = customData?.brand || t.name
  const choose = `/contact?template=${t.id}&palette=${palette}&mode=${mode}${
    customData?.brand ? `&brand=${encodeURIComponent(customData.brand)}` : ''
  }`

  return (
    <>
      <div className="pv-bar">
        <div className="container pv-bar__in">
          <div className="pv-bar__id">
            <Link to="/templates" className="round-btn" aria-label="Back to templates">
              <ArrowLeft size={16} />
            </Link>
            <div>
              <strong>{effectiveBrand}</strong>
              <small>{customData?.tagline || t.tagline}</small>
            </div>
          </div>

          <div className="pv-controls">
            {/* View vs Personalize Mode Selector */}
            <div className="seg pv-mode-seg" role="group" aria-label="Preview or Personalize Mode">
              <button
                type="button"
                className={!isEditMode ? 'on' : ''}
                onClick={() => setIsEditMode(false)}
                title="Preview mode: browse template as visitors would"
              >
                <Eye size={15} /> Preview
              </button>
              <button
                type="button"
                className={isEditMode ? 'on' : ''}
                onClick={() => {
                  setIsEditMode(true)
                  setDrawerOpen(true)
                }}
                title="Personalize mode: replace content & upload photos"
              >
                <Sparkles size={15} /> Personalize
              </button>
            </div>

            <div className="swatches" role="radiogroup" aria-label="Colour palette">
              {palettes.map((p) => (
                <button
                  key={p.id}
                  role="radio"
                  aria-checked={palette === p.id}
                  aria-label={p.name}
                  title={p.name}
                  className={palette === p.id ? 'on' : ''}
                  style={{ '--c1': p.p, '--c2': p.p2 }}
                  onClick={() => update({ palette: p.id })}
                />
              ))}
            </div>

            <div className="seg" role="group" aria-label="Appearance">
              <button
                className={mode === 'light' ? 'on' : ''}
                onClick={() => update({ mode: 'light' })}
                aria-label="Light mode"
              >
                <Sun size={16} />
              </button>
              <button
                className={mode === 'dark' ? 'on' : ''}
                onClick={() => update({ mode: 'dark' })}
                aria-label="Dark mode"
              >
                <Moon size={16} />
              </button>
            </div>

            <div className="seg pv-devices" role="group" aria-label="Device">
              {devices.map((d) => (
                <button
                  key={d.id}
                  className={device === d.id ? 'on' : ''}
                  onClick={() => setDevice(d.id)}
                  aria-label={d.label}
                  title={d.label}
                >
                  <d.icon size={16} />
                </button>
              ))}
            </div>
          </div>

          <Link to={choose} className="btn btn--gold btn--sm">
            Choose this template <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <section className="pv-stage">
        {/* Interactive Guide Banner */}
        {isEditMode ? (
          <div className="pv-personalize-banner">
            <div className="pv-personalize-banner__left">
              <span className="pv-personalize-banner__badge">
                <Sparkles size={12} /> Personalization Mode
              </span>
              <span>
                Click any headline or text to edit in-place, or hover photos to replace them with your own images.
              </span>
            </div>
            <div className="pv-personalize-banner__actions">
              <button
                type="button"
                className="btn btn--gold btn--sm"
                onClick={() => setDrawerOpen(true)}
              >
                <SlidersHorizontal size={14} /> Edit Details & Photos
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={resetToDefaults}
                title="Reset all placeholders and photos to template defaults"
              >
                <RotateCcw size={14} /> Reset
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setIsEditMode(false)}
              >
                Done Editing
              </button>
            </div>
          </div>
        ) : (
          <div className="pv-personalize-banner" style={{ background: 'var(--surface-2)', borderColor: 'var(--line)' }}>
            <div className="pv-personalize-banner__left">
              <span>
                💡 <strong>Make it yours:</strong> Replace placeholder text with your business details and upload your own photos.
              </span>
            </div>
            <div className="pv-personalize-banner__actions">
              <button
                type="button"
                className="btn btn--gold btn--sm"
                onClick={() => {
                  setIsEditMode(true)
                  setDrawerOpen(true)
                }}
              >
                <Sparkles size={14} /> Personalize Content &amp; Photos
              </button>
            </div>
          </div>
        )}

        <div
          className="pv-frame"
          style={{ '--w': `${dev.width}px`, viewTransitionName: transitioning ? 'tpl-shot' : undefined }}
          data-device={device}
        >
          <div className="pv-chrome">
            <i />
            <i />
            <i />
            <span>{effectiveBrand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-demo.com</span>
          </div>
          <div className="pv-scroll">
            <TemplateView id={t.id} palette={palette} mode={mode} />
          </div>
        </div>
        <p className="pv-hint">
          Interactive preview — click texts to edit, upload your own images, try colours and responsive views.
        </p>
      </section>

      {/* Slide-out Customizer Drawer */}
      <TemplateCustomizerDrawer
        template={t}
        palette={palette}
        mode={mode}
        onPaletteChange={(p) => update({ palette: p })}
        onModeChange={(m) => update({ mode: m })}
        onApply={() => setIsEditMode(true)}
      />

      <section className="section">
        <div className="container pv-info">
          <Reveal>
            <span className="eyebrow">{t.category}</span>
            <h2>
              {t.name} <em className="gold-text">template</em>
            </h2>
            <p className="lead">{t.desc}</p>
            <ul className="ticks pv-feats">
              {t.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="pv-summary card">
            <h3>Your selection</h3>
            <dl>
              <div>
                <dt>Template</dt>
                <dd>{t.name}</dd>
              </div>
              <div>
                <dt>Business Name</dt>
                <dd style={{ fontWeight: 700 }}>{effectiveBrand}</dd>
              </div>
              <div>
                <dt>Palette</dt>
                <dd>
                  <i style={{ background: `linear-gradient(135deg, ${chosen.p2}, ${chosen.p})` }} /> {chosen.name}
                </dd>
              </div>
              <div>
                <dt>Mode</dt>
                <dd style={{ textTransform: 'capitalize' }}>{mode}</dd>
              </div>
              <div>
                <dt>Pages</dt>
                <dd>{t.pages.join(' · ')}</dd>
              </div>
            </dl>
            <Link to={choose} className="btn btn--gold btn--block">
              Get this website <ArrowRight size={16} />
            </Link>
            <small>
              <Check size={13} /> Content, logo and domain setup included in every plan.
            </small>
          </Reveal>
        </div>

        <div className="container pv-more">
          <h3 className="h3">More templates</h3>
          <div className="grid grid--3">
            {templates
              .filter((x) => x.id !== t.id)
              .slice(0, 3)
              .map((x) => (
                <TeaserCard key={x.id} t={x} morph={false} />
              ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function TemplatePreview() {
  const { id } = useParams()
  const t = getTemplate(id)

  if (!t) return <Navigate to="/templates" replace />

  return (
    <TemplateCustomizerProvider templateId={t.id}>
      <TemplatePreviewInner template={t} />
    </TemplateCustomizerProvider>
  )
}
