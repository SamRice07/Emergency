import { useEffect, useRef, useState } from 'react'
import ModalShell from './ModalShell.jsx'

const OUTCOMES = {
  perfect: { head: 'PERFECT SHOCK ⚡', sub: '', tone: 'good' },
  good: { head: 'solid jolt', sub: "he's up. lightly crispy. worth it.", tone: 'good' },
  under: { head: 'undercharged', sub: 'still dramatically flatlining. give it more.', tone: 'bad' },
  over: { head: 'you cooked him', sub: 'respectfully, that was way too much power.', tone: 'bad' },
}

export default function DefibModal({ onClose, onCharge }) {
  const [pos, setPos] = useState(0)
  const [locked, setLocked] = useState(null) // null | outcome key
  const rafRef = useRef(0)
  const motion = useRef({ pos: 0, dir: 1, last: 0 })

  // Marker ping-pongs across the bar until you discharge.
  useEffect(() => {
    if (locked) return
    const speed = 92 // % per second
    const loop = (t) => {
      const s = motion.current
      if (!s.last) s.last = t
      const dt = Math.min(0.05, (t - s.last) / 1000)
      s.last = t
      s.pos += s.dir * speed * dt
      if (s.pos >= 100) { s.pos = 100; s.dir = -1 }
      if (s.pos <= 0) { s.pos = 0; s.dir = 1 }
      setPos(s.pos)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [locked])

  const clear = () => {
    if (locked) return
    const d = Math.abs(motion.current.pos - 50)
    const key = d <= 8 ? 'perfect' : d <= 21 ? 'good' : motion.current.pos < 50 ? 'under' : 'over'
    setLocked(key)
    // A clean shock brings the heart rate back on the main monitor.
    if (OUTCOMES[key].tone === 'good') onCharge?.()
  }

  const again = () => {
    motion.current = { pos: 0, dir: 1, last: 0 }
    setPos(0)
    setLocked(null)
  }

  const onKeyDown = (e) => {
    if (!locked && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      clear()
    }
  }

  const result = locked ? OUTCOMES[locked] : null

  return (
    <ModalShell title="Charge the Paddles" onClose={onClose} className="modal-defib">
      <p className="modal-lead small">
        {locked ? (
          'shock delivered.'
        ) : (
          <>tap <span className="accent">CLEAR!</span> when the charge hits the green.</>
        )}
      </p>

      <div className="defib-track" aria-hidden="true">
        <div className="defib-zone good" />
        <div className="defib-zone perfect" />
        <div
          className={`defib-marker${locked ? ` locked ${result.tone}` : ''}`}
          style={{ left: `${pos}%` }}
        />
      </div>

      {!locked ? (
        <>
          <button
            type="button"
            className="defib-btn"
            onClick={clear}
            onKeyDown={onKeyDown}
            aria-label="Discharge the paddles now"
          >
            CLEAR!
          </button>
          <p className="modal-foot center">timing is everything. allegedly.</p>
        </>
      ) : (
        <div className="exam-result">
          <div className={`exam-dx ${result.tone}`}>
            <span className="exam-dx-head">{result.head}</span>
            {result.sub && <span className="exam-dx-sub">{result.sub}</span>}
          </div>
          <div className="defib-again">
            <button type="button" className="btn-ghost" onClick={again}>charge again</button>
          </div>
        </div>
      )}
    </ModalShell>
  )
}
