import { useRef, useState } from 'react'
import {
  ArrowRight,
  Building,
  Check,
  Download,
  MessageSquare,
  Moon,
  Palette,
  Phone,
  RotateCcw,
  Sparkles,
  Sun,
  UploadCloud,
  X,
  Zap,
} from 'lucide-react'
import { useTemplateCustomizer } from '../templates/customizerContext.jsx'
import { palettes } from '../data/templates.js'

export default function TemplateCustomizerDrawer({
  template,
  palette,
  mode,
  onPaletteChange,
  onModeChange,
  onApply,
}) {
  const customizer = useTemplateCustomizer()
  const [activeTab, setActiveTab] = useState('brand')
  const [copied, setCopied] = useState(false)
  const heroFileRef = useRef(null)
  const aboutFileRef = useRef(null)

  if (!customizer) return null

  const {
    customData,
    defaults,
    updateField,
    uploadImage,
    resetToDefaults,
    drawerOpen,
    setDrawerOpen,
  } = customizer

  if (!drawerOpen) return null

  const handleHeroFile = (e) => {
    const file = e.target.files?.[0]
    if (file) uploadImage('heroImage', file)
  }

  const handleAboutFile = (e) => {
    const file = e.target.files?.[0]
    if (file) uploadImage('aboutImage', file)
  }

  const exportConfig = () => {
    const config = {
      template: template.id,
      palette,
      mode,
      customizations: customData,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${template.id}-custom-website.json`
    a.click()
    URL.revokeObjectURL(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="t-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
      <aside className="t-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="t-drawer__header">
          <div>
            <span className="t-drawer__eyebrow">
              <Sparkles size={13} /> Personalize Your Website
            </span>
            <h3>{template.name}</h3>
          </div>
          <button
            type="button"
            className="t-drawer__close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close customizer"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="t-drawer__tabs">
          <button
            type="button"
            className={`t-drawer__tab ${activeTab === 'brand' ? 'on' : ''}`}
            onClick={() => setActiveTab('brand')}
          >
            <Building size={14} /> Brand
          </button>
          <button
            type="button"
            className={`t-drawer__tab ${activeTab === 'hero' ? 'on' : ''}`}
            onClick={() => setActiveTab('hero')}
          >
            <Zap size={14} /> Hero
          </button>
          <button
            type="button"
            className={`t-drawer__tab ${activeTab === 'about' ? 'on' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            <MessageSquare size={14} /> About
          </button>
          <button
            type="button"
            className={`t-drawer__tab ${activeTab === 'contact' ? 'on' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            <Phone size={14} /> Contact
          </button>
          <button
            type="button"
            className={`t-drawer__tab ${activeTab === 'style' ? 'on' : ''}`}
            onClick={() => setActiveTab('style')}
          >
            <Palette size={14} /> Style
          </button>
        </nav>

        <div className="t-drawer__body">
          {activeTab === 'brand' && (
            <div className="t-drawer__section">
              <div className="t-drawer__field">
                <label>
                  <span>Business / Brand Name</span>
                  <input
                    type="text"
                    value={customData.brand || ''}
                    placeholder={defaults.brand}
                    onChange={(e) => updateField('brand', e.target.value)}
                  />
                </label>
                <small className="t-field-hint">
                  Appears in your website header, navigation mark, and footer.
                </small>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Brand Tagline / Slogan</span>
                  <input
                    type="text"
                    value={customData.tagline || ''}
                    placeholder={defaults.tagline}
                    onChange={(e) => updateField('tagline', e.target.value)}
                  />
                </label>
                <small className="t-field-hint">
                  A concise 3-8 word sentence describing what your business does.
                </small>
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
            <div className="t-drawer__section">
              <div className="t-drawer__field">
                <label>
                  <span>Hero Eyebrow Badge</span>
                  <input
                    type="text"
                    value={customData.heroEyebrow || ''}
                    placeholder={defaults.heroEyebrow}
                    onChange={(e) => updateField('heroEyebrow', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Main Hero Headline</span>
                  <textarea
                    rows={2}
                    value={customData.heroTitle || ''}
                    placeholder={defaults.heroTitle}
                    onChange={(e) => updateField('heroTitle', e.target.value)}
                  />
                </label>
                <small className="t-field-hint">
                  Your primary value proposition shown right when visitors land.
                </small>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Hero Subtitle / Description</span>
                  <textarea
                    rows={3}
                    value={customData.heroLead || ''}
                    placeholder={defaults.heroLead}
                    onChange={(e) => updateField('heroLead', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Primary CTA Button Text</span>
                  <input
                    type="text"
                    value={customData.heroCta || ''}
                    placeholder={defaults.heroCta}
                    onChange={(e) => updateField('heroCta', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Hero Background Photo</span>
                </label>
                <div className="t-img-upload-box">
                  <div
                    className="t-img-thumb"
                    style={{ backgroundImage: `url(${customData.heroImage || defaults.heroImage})` }}
                  />
                  <div className="t-img-upload-actions">
                    <button
                      type="button"
                      className="t-btn t-btn--p t-btn--sm"
                      onClick={() => heroFileRef.current?.click()}
                    >
                      <UploadCloud size={14} /> Upload New Photo
                    </button>
                    {customData.heroImage !== defaults.heroImage && (
                      <button
                        type="button"
                        className="t-btn t-btn--o t-btn--sm"
                        onClick={() => updateField('heroImage', defaults.heroImage)}
                      >
                        Reset Photo
                      </button>
                    )}
                    <input
                      ref={heroFileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleHeroFile}
                      style={{ display: 'none' }}
                    />
                  </div>
                </div>
                <small className="t-field-hint">
                  Upload JPG, PNG or WebP. Changes reflect immediately on the live website.
                </small>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="t-drawer__section">
              <div className="t-drawer__field">
                <label>
                  <span>Section Eyebrow</span>
                  <input
                    type="text"
                    value={customData.aboutEyebrow || ''}
                    placeholder={defaults.aboutEyebrow}
                    onChange={(e) => updateField('aboutEyebrow', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>About Headline</span>
                  <input
                    type="text"
                    value={customData.aboutTitle || ''}
                    placeholder={defaults.aboutTitle}
                    onChange={(e) => updateField('aboutTitle', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>About Story / Description</span>
                  <textarea
                    rows={4}
                    value={customData.aboutLead || ''}
                    placeholder={defaults.aboutLead}
                    onChange={(e) => updateField('aboutLead', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__row">
                <div className="t-drawer__field">
                  <label>
                    <span>Metric 1 (Number)</span>
                    <input
                      type="text"
                      value={customData.metric1Val || ''}
                      placeholder={defaults.metric1Val}
                      onChange={(e) => updateField('metric1Val', e.target.value)}
                    />
                  </label>
                </div>
                <div className="t-drawer__field">
                  <label>
                    <span>Metric 1 (Label)</span>
                    <input
                      type="text"
                      value={customData.metric1Lbl || ''}
                      placeholder={defaults.metric1Lbl}
                      onChange={(e) => updateField('metric1Lbl', e.target.value)}
                    />
                  </label>
                </div>
              </div>

              <div className="t-drawer__row">
                <div className="t-drawer__field">
                  <label>
                    <span>Metric 2 (Number)</span>
                    <input
                      type="text"
                      value={customData.metric2Val || ''}
                      placeholder={defaults.metric2Val}
                      onChange={(e) => updateField('metric2Val', e.target.value)}
                    />
                  </label>
                </div>
                <div className="t-drawer__field">
                  <label>
                    <span>Metric 2 (Label)</span>
                    <input
                      type="text"
                      value={customData.metric2Lbl || ''}
                      placeholder={defaults.metric2Lbl}
                      onChange={(e) => updateField('metric2Lbl', e.target.value)}
                    />
                  </label>
                </div>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>About Section Photo</span>
                </label>
                <div className="t-img-upload-box">
                  <div
                    className="t-img-thumb"
                    style={{ backgroundImage: `url(${customData.aboutImage || defaults.aboutImage})` }}
                  />
                  <div className="t-img-upload-actions">
                    <button
                      type="button"
                      className="t-btn t-btn--p t-btn--sm"
                      onClick={() => aboutFileRef.current?.click()}
                    >
                      <UploadCloud size={14} /> Upload New Photo
                    </button>
                    {customData.aboutImage !== defaults.aboutImage && (
                      <button
                        type="button"
                        className="t-btn t-btn--o t-btn--sm"
                        onClick={() => updateField('aboutImage', defaults.aboutImage)}
                      >
                        Reset Photo
                      </button>
                    )}
                    <input
                      ref={aboutFileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAboutFile}
                      style={{ display: 'none' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="t-drawer__section">
              <div className="t-drawer__field">
                <label>
                  <span>Contact / WhatsApp Phone</span>
                  <input
                    type="tel"
                    value={customData.phone || ''}
                    placeholder={defaults.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Official Business Email</span>
                  <input
                    type="email"
                    value={customData.email || ''}
                    placeholder={defaults.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Office / Store Physical Address</span>
                  <textarea
                    rows={2}
                    value={customData.address || ''}
                    placeholder={defaults.address}
                    onChange={(e) => updateField('address', e.target.value)}
                  />
                </label>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Operating Hours</span>
                  <input
                    type="text"
                    value={customData.hours || ''}
                    placeholder={defaults.hours}
                    onChange={(e) => updateField('hours', e.target.value)}
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'style' && (
            <div className="t-drawer__section">
              <div className="t-drawer__field">
                <label>
                  <span>Color Theme Palette</span>
                </label>
                <div className="t-swatches-grid">
                  {palettes.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`t-swatch-card ${palette === p.id ? 'on' : ''}`}
                      onClick={() => onPaletteChange && onPaletteChange(p.id)}
                    >
                      <span
                        className="t-swatch-circle"
                        style={{ background: `linear-gradient(135deg, ${p.p2}, ${p.p})` }}
                      />
                      <span className="t-swatch-name">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="t-drawer__field">
                <label>
                  <span>Appearance Mode</span>
                </label>
                <div className="t-mode-toggle-row">
                  <button
                    type="button"
                    className={`t-mode-btn ${mode === 'light' ? 'on' : ''}`}
                    onClick={() => onModeChange && onModeChange('light')}
                  >
                    <Sun size={16} /> Light Mode
                  </button>
                  <button
                    type="button"
                    className={`t-mode-btn ${mode === 'dark' ? 'on' : ''}`}
                    onClick={() => onModeChange && onModeChange('dark')}
                  >
                    <Moon size={16} /> Dark Mode
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="t-drawer__footer">
          <div className="t-drawer__footer-top">
            <button
              type="button"
              className="t-btn t-btn--o t-btn--sm"
              onClick={resetToDefaults}
              title="Reset all content back to template defaults"
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button
              type="button"
              className="t-btn t-btn--o t-btn--sm"
              onClick={exportConfig}
              title="Download your customized website configuration as JSON"
            >
              {copied ? <Check size={14} /> : <Download size={14} />}
              {copied ? 'Exported!' : 'Export JSON'}
            </button>
          </div>
          <button
            type="button"
            className="t-btn t-btn--p"
            style={{ width: '100%' }}
            onClick={() => {
              setDrawerOpen(false)
              if (onApply) onApply()
            }}
          >
            Apply & Launch Website <ArrowRight size={16} />
          </button>
        </div>
      </aside>
    </div>
  )
}
