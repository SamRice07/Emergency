import { useEffect, useRef, useState } from 'react'
import ModalShell from './ModalShell.jsx'

// Funny milestone lines keyed by how many compressions you've done.
const MILESTONES = [
  [0, 'no pulse. start compressions — push hard and fast.'],
  [4, 'ribs intact (probably). keep pumping.'],
  [9, 'color\'s coming back to his face.'],
  [14, 'he\'s starting to come around.'],
  [20, 'vitals climbing! do not stop now.'],
  [28, '30 compressions, textbook. one more push—'],
]

function milestoneFor(n) {
  let msg = MILESTONES[0][1]
  for (const [count, text] of MILESTONES) if (n >= count) msg = text
  return msg
}

export default function CprModal({ onClose, onComplete }) {
  const [vitality, setVitality] = useState(8)
  const [compressions, setCompressions] = useState(0)
  const [revived, setRevived] = useState(false)
  const [pump, setPump] = useState(0) // bumps the heart scale on each tap
  const decayRef = useRef(null)

  // Vitality drains while he's not revived — you have to keep tapping.
  useEffect(() => {
    if (revived) return
    decayRef.current = setInterval(() => {
      setVitality((v) => Math.max(0, v - 3))
    }, 200)
    return () => clearInterval(decayRef.current)
  }, [revived])

  // Reviving him unlocks the next action card.
  useEffect(() => {
    if (revived) onComplete?.()
  }, [revived])

  const push = () => {
    if (revived) return
    setPump((p) => p + 1)
    setCompressions((c) => c + 1)
    setVitality((v) => {
      const next = Math.min(100, v + 11)
      if (next >= 100) setRevived(true)
      return next
    })
  }

  const reset = () => {
    setVitality(8)
    setCompressions(0)
    setRevived(false)
    setPump(0)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      push()
    }
  }

  const flat = vitality <= 0 && !revived

  return (
    <ModalShell title="Administer CPR" onClose={onClose} className="modal-cpr">
      <p className="modal-lead small">
        {revived ? (
          <>He's breathing!!</>
        ) : flat ? (
          <>he's gone quiet... <span className="accent">don't give up on him.</span></>
        ) : (
          milestoneFor(compressions)
        )}
      </p>

      <div className="vit-row">
        <span className="vit-label">vitality</span>
        <div className="vit-bar">
          <div
            className={`vit-fill${revived ? ' done' : ''}`}
            style={{ width: `${vitality}%` }}
          />
        </div>
        <span className="vit-pct">{vitality}%</span>
      </div>

      <button
        type="button"
        className={`cpr-pad${revived ? ' revived' : ''}`}
        onClick={push}
        onKeyDown={onKeyDown}
        aria-label="Tap to perform a chest compression"
      >
        <span key={pump} className="cpr-heart" aria-hidden="true">
          {revived ? '❤️‍🩹' : '🫀'}
        </span>
        <span className="cpr-cta">
          {revived ? 'REVIVED' : 'TAP TAP TAP'}
        </span>
        <span className="cpr-count">{compressions} compressions</span>
      </button>

      {revived && (
        <div className="cpr-foot">
          <button type="button" className="btn-ghost" onClick={reset}>do it again</button>
        </div>
      )}
    </ModalShell>
  )
}
