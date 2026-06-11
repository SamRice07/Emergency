import { useEffect, useRef, useState } from 'react'

// One heartbeat segment (width 150, baseline y=80). Repeated to fill the monitor.
const SEG = 'l30 0 l6 -6 l6 6 l16 0 l4 12 l6 -64 l6 84 l6 -32 l14 -10 l12 10 l44 0'
const SEGMENTS = 8
const SEG_WIDTH = 150

const RESTING = 142 // before Georgia Blue accepts
const SMITTEN = 178 // after she accepts
const HOVER_BUMP = 6

function buildPath() {
  let d = 'M0 80'
  for (let i = 0; i < SEGMENTS; i++) d += ' ' + SEG
  return d
}

const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3)

export default function HeartMonitor({ excited = false, flatlined = false }) {
  const [boosted, setBoosted] = useState(false)
  const [bpm, setBpm] = useState(RESTING)
  const [flutter, setFlutter] = useState(0)
  const [spike, setSpike] = useState(false)
  const [highlight, setHighlight] = useState(false)
  const spikeTimer = useRef(null)
  const bpmRef = useRef(RESTING)
  const rafRef = useRef(0)

  // Where the heart rate *wants* to be right now. Flatline overrides everything.
  const base = excited ? SMITTEN : RESTING
  const target = flatlined ? 0 : boosted ? base + HOVER_BUMP : base

  // Smoothly tween the displayed BPM toward the target. The big jump when
  // Georgia Blue accepts is slow enough to clearly watch it climb.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const start = bpmRef.current
    const end = target
    if (reduce || start === end) {
      bpmRef.current = end
      setBpm(end)
      return
    }
    const distance = Math.abs(end - start)
    const duration = Math.min(2200, Math.max(280, distance * 42))
    const t0 = performance.now()
    cancelAnimationFrame(rafRef.current)
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      const val = Math.round(start + (end - start) * easeOutCubic(p))
      bpmRef.current = val
      setBpm(val)
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target])

  // Gentle wander so the number doesn't sit perfectly still, like a real monitor.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => setFlutter(Math.floor(Math.random() * 5) - 2), 1100)
    return () => clearInterval(id)
  }, [])

  // When Georgia joins, glow the monitor for a few seconds so the spike is obvious.
  useEffect(() => {
    if (!excited) return
    setHighlight(true)
    const t = setTimeout(() => setHighlight(false), 3300)
    return () => clearTimeout(t)
  }, [excited])

  const displayBpm = flatlined ? 0 : Math.max(0, bpm + flutter)

  const enter = () => setBoosted(true)
  const leave = () => setBoosted(false)

  const handleClick = () => {
    if (flatlined) return
    setSpike(true)
    if (spikeTimer.current) clearTimeout(spikeTimer.current)
    spikeTimer.current = setTimeout(() => setSpike(false), 520)
  }

  return (
    <section
      className={`card monitor-card reveal${highlight ? ' highlight' : ''}`}
      style={{ '--d': '560ms' }}
    >
      <div className="monitor-head">
        <span className="label">Live Heart Monitor</span>
      </div>

      <div className="monitor-body">
        <button
          type="button"
          className={`graph${boosted ? ' boost' : ''}${spike ? ' spike' : ''}${
            excited ? ' excited' : ''
          }${flatlined ? ' flat' : ''}`}
          onMouseEnter={enter}
          onMouseLeave={leave}
          onFocus={enter}
          onBlur={leave}
          onClick={handleClick}
          aria-label="Heart monitor graph. Activate for a dramatic heartbeat."
        >
          <svg
            className="ecg"
            viewBox="0 0 600 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g className="ecg-scroll ecg-beats">
              <path className="ecg-line" d={buildPath()} />
              <path
                className="ecg-line"
                d={buildPath()}
                transform={`translate(${SEG_WIDTH * SEGMENTS} 0)`}
              />
            </g>
            <line className="ecg-flatline" x1="0" y1="80" x2="600" y2="80" />
          </svg>
        </button>

        <div className="monitor-panel">
          <span className="label">Heart Rate</span>
          <span className={`bpm-value${(boosted || excited) && !flatlined ? ' up' : ''}`}>
            {displayBpm}
          </span>
          <span className="bpm-unit">BPM</span>
        </div>
      </div>
    </section>
  )
}
