import { useEffect, useRef, useState } from 'react'

// Branching chat. Every path lands on `intentions`, which only offers Reply.
const SCRIPT = {
  start: {
    mom: [
      'Hi Georgia, this is Nick\'s mom.',
      'I heard you were the one who helped him at the hospital.',
      'I wanted to thank you.',
    ],
    options: [
      { label: "Of course. I'm glad he's okay.", next: 'glad' },
      { label: 'It was no trouble at all.', next: 'modest' },
      { label: 'How is he doing now?', next: 'asking' },
    ],
  },
  glad: {
    mom: [
      'That\'s very kind of you.',
      'Not many people would have known what to do.',
    ],
    options: [
      { label: "I'm just happy I could help.", next: 'intentions' },
      { label: 'Anyone would have done the same.', next: 'intentions' },
    ],
  },
  modest: {
    mom: [
      'Still, it means a lot to me.',
      'I\'m just glad you were there.',
    ],
    options: [
      { label: "I'm really glad he's alright.", next: 'intentions' },
      { label: 'Please, don\'t mention it.', next: 'intentions' },
    ],
  },
  asking: {
    mom: [
      'He\'s resting at home now. A little shaken, but fine.',
      'He asked me to thank you as well.',
    ],
    options: [
      { label: "That's good to hear.", next: 'intentions' },
      { label: 'Glad he\'s feeling better.', next: 'intentions' },
    ],
  },
  intentions: {
    mom: [
      'Before I let you go, can I ask you one thing?',
      'What are your intentions with my son?',
    ],
    reply: true,
  },
}

function StatusBar() {
  return (
    <div className="phone-status" aria-hidden="true">
      <span className="status-time">9:41</span>
      <span className="status-island" />
      <span className="status-icons">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <path d="M1 4.2a11 11 0 0 1 15 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M3.8 7a7 7 0 0 1 9.4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="8.5" cy="9.6" r="1.3" fill="currentColor" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="16" height="9" rx="2" fill="currentColor" />
          <path d="M25 4.5v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
        </svg>
      </span>
    </div>
  )
}

export default function MomModal({ onClose }) {
  const [node, setNode] = useState('start')
  const [log, setLog] = useState(() =>
    SCRIPT.start.mom.map((text) => ({ from: 'mom', text }))
  )
  const endRef = useRef(null)
  const backRef = useRef(null)

  // Escape to close + initial focus (ModalShell normally handles this).
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const t = setTimeout(() => backRef.current?.focus(), 30)
    return () => {
      document.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [onClose])

  // Keep the newest message in view as the thread grows.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [log])

  const choose = (option) => {
    const target = SCRIPT[option.next]
    setLog((l) => [
      ...l,
      { from: 'me', text: option.label },
      ...target.mom.map((text) => ({ from: 'mom', text })),
    ])
    setNode(option.next)
  }

  const current = SCRIPT[node]

  return (
    <div className="overlay center" onMouseDown={onClose}>
      <div
        className="phone"
        role="dialog"
        aria-modal="true"
        aria-label="Messages with Nick's Mom"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="phone-screen">
          <StatusBar />

          <div className="phone-header">
            <button ref={backRef} type="button" className="phone-back" onClick={onClose} aria-label="Close">
              <svg width="13" height="22" viewBox="0 0 13 22" fill="none">
                <path d="M11 2 2 11l9 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="phone-contact">
              <span className="phone-avatar" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="9" r="4" />
                  <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7Z" />
                </svg>
              </span>
              <span className="phone-name">Nick's Mom ›</span>
            </div>
            <span className="phone-actions" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="2.5" y="6.5" width="12" height="11" rx="3" stroke="currentColor" strokeWidth="1.8" />
                <path d="M14.5 10.5 21 7v10l-6.5-3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            </span>
          </div>

          <div className="chat">
            {log.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="phone-composer">
            {current.reply ? (
              <button
                type="button"
                className="btn-primary chat-reply"
                onClick={() => {
                  window.location.href = 'sms:2023523626'
                }}
              >
                Reply
              </button>
            ) : (
              <div className="chat-options">
                {current.options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    className="chat-option"
                    onClick={() => choose(o)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="phone-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
