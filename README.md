# Adhavan T S B — Interactive 3D Portfolio

A persistent React Three Fiber environment layered beneath an editorial, terminal-inspired portfolio. Built for **Adhavan T S B**, Full Stack Developer and Data Engineer based in Chennai, India.

**Live site:** https://adhavantsb.github.io/adhavan-cosmos-mousescroll/

The experience follows a seven-stop scroll journey: Hero, About, Projects, Skills, Journey, Community and Contact. The 3D camera, lighting and geometry shift with each section while the DOM content animates in a fixed overlay.

## Stack

- React 19 + Vite 8
- Three.js, `@react-three/fiber`, `@react-three/drei`
- Framer Motion
- Tailwind CSS 3
- Lucide React + React Icons
- Vitest + Testing Library

## Quick start

```bash
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). The local screenshot run for this build used `http://127.0.0.1:4173`.

Other scripts:

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Screenshots and verification

Final captures are in [`screenshots/`](screenshots/), with desktop and mobile views of every section plus the project modal, GitHub tab and contact fallback. The live reference was compared at equivalent scroll stops during development; reference captures themselves are not redistributed because they contain another person's portrait.

Verified on 1 December 2026:

- `npm run lint` — clean
- `npm test` — 13/13 tests passing
- `npm run build` — successful production build
- No horizontal overflow at 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844 or 360×800

## Contact form

The form validates name, email, subject and message. Delivery has two modes:

1. **Formspree** — create `.env` from `.env.example` and set `VITE_FORMSPREE_ID`. The form posts to `https://formspree.io/f/<id>`.
2. **Email fallback** — when no Formspree ID is configured, submitting shows an email-ready panel with a prefilled `mailto:` link. The visitor opens their email app, and the UI explicitly says no message is sent automatically.

No credentials or tokens belong in frontend code.

## Data and content

- `src/data/config.js` — identity, summary, skills, experience, education, certifications and BHUMI Chennai community content.
- `src/data/projects.js` — six featured projects with overview, problem, architecture, contribution, technology, features, covers and verified links.

Project covers in `public/projects/` are original **concept previews**, not screenshots of private employer software. Dial Care, the ADF migration, the TechStar timesheet solution and the Document Extraction API are private/employer work and link nowhere. Aval Speak & Listen and Greenden link to their public repositories.

## GitHub activity

`src/utils/github.js` fetches the public profile and repositories for `ADHAVANTSB`, caches successful responses in `sessionStorage` for 15 minutes, and surfaces rate-limit or network failures instead of inventing data. The Journey → GitHub tab renders a contribution chart from `ghchart.rshah.org` with a graceful fallback, live profile counts, and selected repositories. No token is used.

## Structure

```text
src/
  App.jsx                     scroll progression and app shell
  index.css                   Tailwind layers, fonts, glass/neon tokens
  data/
    config.js                 all personal, career and community content
    projects.js               project registry
  sections/
    Hero.jsx                  editorial hero, stats, primary actions
    About.jsx                 bio and portrait panel
    Projects.jsx              expandable project carousel + detail modal
    Skills.jsx                categorised technology tiles
    Journey.jsx               experience, education, GitHub, resume tabs
    Community.jsx             BHUMI Chennai leadership and impact
    Contact.jsx               contact links, validated form, footer
  three/
    CanvasLayout.jsx          WebGL check, responsive canvas, reduced motion
    Scene.jsx                 lights, fog and environment composition
    CameraRig.jsx             scroll-driven camera states
    environments/             background, midground and foreground depth
  components/
    layout/                   preloader, overlay, section navigation, progress
    MagneticButton.jsx        pointer-magnet buttons
    CustomCursor.jsx          desktop neon cursor
    CanvasErrorBoundary.jsx   static fallback if WebGL fails
    GlobalErrorBoundary.jsx   terminal-style fatal error screen
  utils/github.js             cached GitHub API client
  test/                       data and section smoke tests
```

## Accessibility and performance

- Skip link, section regions and labelled controls.
- `prefers-reduced-motion` disables camera breathing, star/sparkle motion and shortens section transitions.
- WebGL support is detected; an error boundary provides a static gradient fallback.
- `PerformanceMonitor` lowers scene quality and disables fog/foreground particles when frame rate drops.
- Touch devices do not receive the custom cursor; navigation collapses to a full-screen menu.

## Assets

- Portrait: `public/Adhavan-400.webp`, `Adhavan-720.webp`, `Adhavan-720.jpg`
- Resume: `public/Adhavan_TSB_Resume.pdf`
- Social preview: `public/og-preview.png`
- Project concept covers: `public/projects/*.svg`

## Attribution

The project architecture and visual direction are adapted from the MIT-licensed [SiddhuPudi/Portfolio](https://github.com/SiddhuPudi/Portfolio) by Pudi Thrivikram. All personal content, projects, copy and Adhavan-specific assets have been replaced. See `LICENSE`.

---

© 2026 Adhavan T S B · Designed & Built by Adhavan
