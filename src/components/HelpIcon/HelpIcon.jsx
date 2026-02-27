import { useState, useCallback } from 'react'
import { helpContent, helpConfig } from '../../generated/help'
import HelpViewer from '../HelpViewer/HelpViewer'
import './HelpIcon.css'

function HelpIcon({ helpKey, className }) {
  const [open, setOpen] = useState(false)
  const [anchorRect, setAnchorRect] = useState(null)

  const config = helpConfig?.keys?.[helpKey]
  const enabled = helpConfig?.enabled !== false && config?.helpEnabled === true
  const content = helpContent?.[helpKey]
  const direction = config?.helpDirection ?? 'right'
  const place = direction === 'left' ? 'left' : 'right'

  const handleClick = useCallback(
    (e) => {
      e.preventDefault()
      e.stopPropagation()
      if (!content) return
      setAnchorRect(e.currentTarget.getBoundingClientRect())
      setOpen(true)
    },
    [content]
  )

  const handleClose = useCallback(() => setOpen(false), [])

  if (!enabled || !content) return null

  return (
    <>
      <button
        type="button"
        className={`help-icon help-icon--${place} ${className ?? ''}`.trim()}
        onClick={handleClick}
        aria-label="Show help"
        title="Help"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
      </button>
      {open && (
        <HelpViewer
          content={content}
          onClose={handleClose}
          anchorRect={anchorRect}
        />
      )}
    </>
  )
}

export default HelpIcon
