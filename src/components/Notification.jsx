export default function Notification({ open, onClose }) {
  if (!open) return null

  return (
    <div className="notif" role="status">
      <div className="notif-avatar" aria-hidden="true">GB</div>
      <div className="notif-body">
        <span className="notif-name">Georgia Blue</span>
        <span className="notif-text">
          accepted your <strong>CPR request</strong>.
        </span>
      </div>
      <button type="button" className="notif-close" onClick={onClose} aria-label="Dismiss notification">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
