import { useRef, useState } from 'react'

export default function PatientCard() {
  const [pressed, setPressed] = useState(false)
  const pressTimer = useRef(null)

  const handlePress = () => {
    setPressed(true)
    if (pressTimer.current) clearTimeout(pressTimer.current)
    pressTimer.current = setTimeout(() => setPressed(false), 160)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handlePress()
    }
  }

  return (
    <section
      className={`card patient-card reveal${pressed ? ' pressed' : ''}`}
      style={{ '--d': '460ms' }}
      role="button"
      tabIndex={0}
      onClick={handlePress}
      onKeyDown={onKeyDown}
      aria-label="Patient chart for Nick Makhatadze. Activate to update chart."
    >
      <div className="silhouette" aria-hidden="true">
        <div className="silhouette-glow" />
        <svg viewBox="0 0 120 120" width="100%" height="100%">
          {/* simple side-profile silhouette of a guy */}
          <path
            d="M44 96c0-2 1-9 1-13-7-4-12-12-12-22 0-6 0-9 1-13 2-9 9-16 19-16 12 0 19 8 20 19 1 0 4 1 4 5s-3 7-5 7c-1 6-4 11-8 14 0 4 1 11 1 13 6 2 22 6 26 13 3 5 4 13 4 18H14c0-6 1-13 4-18 4-7 20-11 26-13Z"
            fill="url(#sil)"
          />
          <defs>
            <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a2b31" />
              <stop offset="1" stopColor="#16171b" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="patient-info">
        <span className="label">Patient</span>

        <span className="patient-name">
          <span className="patient-name-text">Nick Makhatadze</span>
          <span className="name-underline" aria-hidden="true" />
        </span>

        <dl className="patient-rows">
          <div className="patient-row">
            <dt>Symptoms:</dt>
            <dd>whiplash, a couple bruised ribs, and a mild concussion</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
