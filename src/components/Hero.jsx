export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero-title reveal" style={{ '--d': '60ms' }}>
        Certified <span className="accent">CPR</span>
        <br />
        Needed ASAP
      </h1>

      <p className="hero-location reveal" style={{ '--d': '220ms' }}>
        <span className="pin" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
              stroke="var(--accent)"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="10" r="2.4" fill="var(--accent)" />
          </svg>
        </span>
        Morison Hall <span className="dot-sep">•</span> Room 218
      </p>

      <p className="hero-sub reveal" style={{ '--d': '360ms' }}>
        Brought in after a car accident. Stable, conscious, and in pain.
      </p>
    </section>
  )
}
