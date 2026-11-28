/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { getTemplateDefaults } from './customizerDefaults.js'

const TemplateCustomizerContext = createContext(null)

export function TemplateCustomizerProvider({ templateId, children }) {
  const defaults = getTemplateDefaults(templateId)
  const storageKey = `pinakx_custom_${templateId}`

  // Load saved customization from localStorage if available
  const [customData, setCustomData] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? { ...defaults, ...JSON.parse(saved) } : { ...defaults }
    } catch {
      return { ...defaults }
    }
  })

  const [isEditMode, setIsEditMode] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Persist edits to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(customData))
    } catch {
      // storage limit or disabled
    }
  }, [storageKey, customData])

  const updateField = (field, value) => {
    setCustomData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const uploadImage = (field, file) => {
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    updateField(field, objectUrl)
  }

  const resetToDefaults = () => {
    setCustomData({ ...defaults })
    try {
      localStorage.removeItem(storageKey)
    } catch {
      // noop
    }
  }

  return (
    <TemplateCustomizerContext.Provider
      value={{
        templateId,
        defaults,
        customData,
        isEditMode,
        setIsEditMode,
        drawerOpen,
        setDrawerOpen,
        updateField,
        uploadImage,
        resetToDefaults,
      }}
    >
      {children}
    </TemplateCustomizerContext.Provider>
  )
}

export function useTemplateCustomizer() {
  return useContext(TemplateCustomizerContext)
}

/**
 * Inline editable text element with direct in-place editing when isEditMode is true.
 */
export function EditableText({
  field,
  as: Component = 'span',
  className = '',
  style,
  placeholder,
  children,
}) {
  const customizer = useTemplateCustomizer()

  if (!customizer || !customizer.isEditMode) {
    const val = customizer?.customData?.[field] ?? children
    return <Component className={className} style={style}>{val}</Component>
  }

  const { customData, updateField, defaults } = customizer
  const currentVal = customData?.[field] !== undefined ? customData[field] : (children || defaults?.[field] || '')

  return (
    <Component
      className={`t-editable ${className}`}
      style={style}
      contentEditable
      suppressContentEditableWarning
      data-placeholder={placeholder || 'Click to edit text...'}
      title="Click directly to edit this text"
      onBlur={(e) => {
        const text = e.currentTarget.innerText.trim()
        updateField(field, text || defaults?.[field] || '')
      }}
    >
      {currentVal}
    </Component>
  )
}

/**
 * Image container with on-hover "Replace Photo" upload button when isEditMode is true.
 */
export function EditableImage({
  field,
  defaultSrc,
  alt = '',
  className = '',
  style,
  children,
}) {
  const customizer = useTemplateCustomizer()
  const currentSrc = customizer?.customData?.[field] || defaultSrc

  if (!customizer || !customizer.isEditMode) {
    if (children) return children({ src: currentSrc })
    return <img src={currentSrc} alt={alt} className={className} style={style} />
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      customizer.uploadImage(field, file)
    }
  }

  return (
    <div className={`t-editable-media-wrap ${className}`} style={{ position: 'relative', ...style }}>
      {children ? children({ src: currentSrc }) : <img src={currentSrc} alt={alt} />}
      <label className="t-image-upload-badge" title="Click to replace this photo">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
          <circle cx="12" cy="13" r="4"/>
        </svg>
        <span>Change Photo</span>
        <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
      </label>
    </div>
  )
}
