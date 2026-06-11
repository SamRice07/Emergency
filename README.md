# Certified CPR Needed ASAP

A goofy, polished single-page site. Dark mode, coral accents, soft animations,
and a few micro-interactions. It is, very clearly, **not** a real emergency alert.

## Run it

```bash
npm install
npm run dev      # local dev at http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Stack

Plain React + Vite, standard CSS (no UI libraries). All animation is CSS
transitions/keyframes and respects `prefers-reduced-motion`.

## Structure

```
src/
  App.jsx                 shared state (active modal + toast)
  styles.css              all styling + CSS variables
  components/
    TopBar.jsx            "Heart Alert" + not-an-emergency badge
    Hero.jsx              headline / location / subtext
    PatientCard.jsx       silhouette, name annotation, click toast
    HeartMonitor.jsx      animated ECG; Georgia Blue accepts -> BPM climbs
    Notification.jsx      "Georgia Blue accepted" load notification
    ActionCards.jsx       three game triggers + a hand-drawn arrow note
    ModalShell.jsx        shared overlay/panel (Escape, focus, close)
    CprModal.jsx          game 1 - mash to revive (vitality drains)
    DefibModal.jsx        game 2 - "CLEAR!" timing bar (don't overcook him)
    ExamModal.jsx         game 3 - you diagnose him; reactive verdict
    Toast.jsx             one-at-a-time toast
    Footer.jsx            tiny disclaimer footer
```
