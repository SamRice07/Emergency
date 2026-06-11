import { useEffect, useRef, useState } from 'react'
import Hero from './components/Hero.jsx'
import PatientCard from './components/PatientCard.jsx'
import HeartMonitor from './components/HeartMonitor.jsx'
import ActionCards from './components/ActionCards.jsx'
import Notification from './components/Notification.jsx'
import CprModal from './components/CprModal.jsx'
import DefibModal from './components/DefibModal.jsx'
import MomModal from './components/MomModal.jsx'

export default function App() {
  // null | "cpr" | "defib" | "mom"
  const [activeModal, setActiveModal] = useState(null)

  // Load sequence: Georgia joins → heart rate spikes → he flatlines →
  // she charges the paddles → heart rate comes back.
  const [notifOpen, setNotifOpen] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [flatlined, setFlatlined] = useState(false)
  const [spotlight, setSpotlight] = useState(false)
  const monitorRef = useRef(null)

  // Action cards unlock one at a time: paddles → CPR → meet the mother.
  const [chargeDone, setChargeDone] = useState(false)
  const [cprDone, setCprDone] = useState(false)

  useEffect(() => {
    const tNotif = setTimeout(() => setNotifOpen(true), 2000)
    const tSpike = setTimeout(() => setAccepted(true), 2000)
    const tFlat = setTimeout(() => setFlatlined(true), 6300)
    const tHide = setTimeout(() => setNotifOpen(false), 6800)
    return () => {
      clearTimeout(tNotif)
      clearTimeout(tSpike)
      clearTimeout(tFlat)
      clearTimeout(tHide)
    }
  }, [])

  // When the rate spikes: dim everything else and scroll to the monitor so the
  // climb is front-and-center. The view stays on the monitor afterward.
  useEffect(() => {
    if (!accepted) return
    setSpotlight(true)
    const toMonitor = setTimeout(() => {
      monitorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 150)
    const end = setTimeout(() => setSpotlight(false), 3300)
    return () => {
      clearTimeout(toMonitor)
      clearTimeout(end)
    }
  }, [accepted])

  // Lock user scrolling during the spotlight (our programmatic scroll still runs).
  useEffect(() => {
    if (!spotlight) return
    const prevent = (e) => e.preventDefault()
    const keyBlock = (e) => {
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
      if (keys.includes(e.key)) e.preventDefault()
    }
    window.addEventListener('wheel', prevent, { passive: false })
    window.addEventListener('touchmove', prevent, { passive: false })
    window.addEventListener('keydown', keyBlock)
    return () => {
      window.removeEventListener('wheel', prevent)
      window.removeEventListener('touchmove', prevent)
      window.removeEventListener('keydown', keyBlock)
    }
  }, [spotlight])

  // A successful shock in the paddles game brings him back and unlocks CPR.
  const handleCharge = () => {
    setFlatlined(false)
    setChargeDone(true)
  }

  return (
    <div className="page">
      <div className={`wrap${spotlight ? ' spotlight' : ''}`}>
        <Hero />
        <PatientCard />
        <div ref={monitorRef} className="monitor-wrap">
          <HeartMonitor excited={accepted} flatlined={flatlined} />
        </div>
        <ActionCards
          setActiveModal={setActiveModal}
          chargePulse={flatlined}
          chargeDone={chargeDone}
          cprDone={cprDone}
        />
      </div>

      {activeModal === 'cpr' && (
        <CprModal onClose={() => setActiveModal(null)} onComplete={() => setCprDone(true)} />
      )}
      {activeModal === 'defib' && (
        <DefibModal onClose={() => setActiveModal(null)} onCharge={handleCharge} />
      )}
      {activeModal === 'mom' && (
        <MomModal onClose={() => setActiveModal(null)} />
      )}

      <Notification open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  )
}
