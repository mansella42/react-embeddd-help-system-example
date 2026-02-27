import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { guideContent } from '../../generated/help'
import './GuidesOverlay.css'

// Root-level guides that have a page equivalent; used only for default when opening.
const ROUTE_TO_GUIDE = {
  '/': 'Subscribers',
  '/plans': 'Plans',
  '/admin': 'Admin',
}

const ROOT_GUIDE_ORDER = ['Subscribers', 'Plans', 'Admin']

function formatGuideLabel(key) {
  return key
    .split('.')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' / ')
}

function getOrderedGuideKeys() {
  const keys = Object.keys(guideContent || {})
  const rootFirst = ROOT_GUIDE_ORDER.filter((k) => keys.includes(k))
  const rest = keys.filter((k) => !ROOT_GUIDE_ORDER.includes(k)).sort()
  return [...rootFirst, ...rest]
}

function GuidesOverlay({ isOpen, onClose }) {
  const location = useLocation()
  const orderedKeys = getOrderedGuideKeys()
  const [activeGuide, setActiveGuide] = useState(() => {
    const fromRoute = ROUTE_TO_GUIDE[location.pathname]
    if (fromRoute && guideContent[fromRoute]) return fromRoute
    return orderedKeys[0] || null
  })

  useEffect(() => {
    if (!isOpen || !guideContent) return
    const keys = getOrderedGuideKeys()
    if (!keys.length) return
    const fromRoute = ROUTE_TO_GUIDE[location.pathname]
    if (fromRoute && guideContent[fromRoute]) {
      setActiveGuide(fromRoute)
    } else {
      setActiveGuide(keys[0])
    }
  }, [isOpen, location.pathname])

  if (!isOpen) return null

  const guides = orderedKeys
  const content = activeGuide ? guideContent[activeGuide] : null

  return (
    <div className="guides-overlay guides-overlay--open" role="dialog" aria-label="Guides">
      <div className="guides-overlay-panel">
        <header className="guides-overlay-header">
          <div className="guides-overlay-nav">
            {guides.map((key) => (
              <button
                key={key}
                type="button"
                className={`guides-pill ${activeGuide === key ? 'guides-pill--active' : ''}`}
                onClick={() => setActiveGuide(key)}
              >
                {formatGuideLabel(key)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="guides-overlay-close"
            onClick={onClose}
            aria-label="Close guides"
          >
            ×
          </button>
        </header>
        <div className="guides-overlay-body">
          {content ? (
            <div className="guides-overlay-content">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          ) : (
            <p className="guides-overlay-empty">No guide available for this section.</p>
          )}
        </div>
      </div>
      <div className="guides-overlay-backdrop" onClick={onClose} aria-hidden />
    </div>
  )
}

export default GuidesOverlay
