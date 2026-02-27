import { useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import './HelpViewer.css'

function HelpViewer({ content, onClose, anchorRect }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  if (!content) return null

  return (
    <>
      <div className="help-viewer-backdrop" onClick={onClose} aria-hidden />
      <div
        className="help-viewer-popover"
        role="dialog"
        aria-label="Help"
        style={
          anchorRect
            ? {
                top: anchorRect.bottom + 8,
                left: Math.min(anchorRect.left, window.innerWidth - 360),
              }
            : undefined
        }
      >
        <button
          type="button"
          className="help-viewer-close"
          onClick={onClose}
          aria-label="Close help"
        >
          ×
        </button>
        <div className="help-viewer-content">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </>
  )
}

export default HelpViewer
