import { useEffect, useRef, useState } from 'react'
import { getTemplate, themeVars } from '../data/templates.js'
import { TemplateCustomizerProvider, useTemplateCustomizer } from './customizerContext.jsx'
import Food from './Food.jsx'
import Education from './Education.jsx'
import SocialMedia from './SocialMedia.jsx'
import Ecommerce from './Ecommerce.jsx'
import Fintech from './Fintech.jsx'
import Healthcare from './Healthcare.jsx'
import RealEstate from './RealEstate.jsx'
import Fitness from './Fitness.jsx'
import Travel from './Travel.jsx'
import Manufacturing from './Manufacturing.jsx'
import './templates.css'

const registry = {
  food: Food,
  education: Education,
  social: SocialMedia,
  ecommerce: Ecommerce,
  fintech: Fintech,
  healthcare: Healthcare,
  realestate: RealEstate,
  fitness: Fitness,
  travel: Travel,
  manufacturing: Manufacturing,
}

/** Renders a template with the chosen palette + mode. Links are inert inside previews. */
export function TemplateView({ id, palette, mode }) {
  const tpl = getTemplate(id)
  const resolvedId = tpl?.id || id
  const Cmp = registry[resolvedId]
  const existingCustomizer = useTemplateCustomizer()
  if (!Cmp) return null
  const stop = (e) => {
    if (e.target.closest('a[href^="#"]')) e.preventDefault()
  }

  const content = (
    <div className={`tpl tpl--${resolvedId}`} data-mode={mode} style={themeVars(palette, mode)} onClick={stop}>
      <Cmp />
    </div>
  )

  if (existingCustomizer && existingCustomizer.templateId === resolvedId) {
    return content
  }

  return (
    <TemplateCustomizerProvider templateId={resolvedId}>
      {content}
    </TemplateCustomizerProvider>
  )
}

/** Scaled, non-interactive live thumbnail of a template. */
export function TemplateThumb({ id, palette, mode, width = 1200, ratio = 0.62 }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.3)

  useEffect(() => {
    const el = box.current
    if (!el) return undefined
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])

  return (
    <div className="tpl-thumb" ref={box} style={{ aspectRatio: `1 / ${ratio}` }} aria-hidden="true" inert>
      <div className="tpl-thumb__in" style={{ width, transform: `scale(${scale})` }}>
        <TemplateView id={id} palette={palette} mode={mode} />
      </div>
    </div>
  )
}
