function Arrow() {
  return (
    <span className="card-arrow" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export default function ActionCards({ setActiveModal, chargePulse = false }) {
  return (
    <section className="actions-section reveal" style={{ '--d': '660ms' }}>
      <div className="actions">
        {/* timing game — CLEAR! */}
        <button
          type="button"
          className={`card action action-shake${chargePulse ? ' action-pulse' : ''}`}
          onClick={() => setActiveModal('defib')}
        >
          <span className="action-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M13 3 5 13h5l-1 8 8-10h-5l1-8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="action-text">
            <span className="action-title">Charge the Paddles</span>
          </span>
          <Arrow />
        </button>

        {/* mash to revive */}
        <button type="button" className="card action action-shake" onClick={() => setActiveModal('cpr')}>
          <span className="action-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 20s-7-4.6-7-9.6A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 3.4c0 5-7 9.6-7 9.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M7.5 12.4h2l1-2 1.6 3.4 1-1.4h2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="action-text">
            <span className="action-title">Administer CPR</span>
          </span>
          <Arrow />
        </button>

        {/* flagship — nick's mom calls */}
        <button type="button" className="card action action-primary action-rotate" onClick={() => setActiveModal('mom')}>
          <span className="action-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M15.5 13.6l-1.7 1.7a12.5 12.5 0 0 1-5.1-5.1l1.7-1.7L8 4H4.2C4.2 13 11 19.8 20 19.8V16l-4.5-2.4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="action-text">
            <span className="action-title">Meet the Mother</span>
          </span>
          <Arrow />
        </button>
      </div>
    </section>
  )
}
