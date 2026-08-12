# SkillNxt — Signal (theme refresh)

A React + Tailwind + Framer Motion rebuild of the SkillNxt curriculum site,
keeping the original architecture and component/prop contracts, with a new
"Signal" visual theme and a genuinely interactive canvas background.

## Run it

```bash
npm install
npm run dev
```

Requires Node 18+. Everything is plain Vite — no extra setup.

## What's new

**Theme — "Signal"**
Deep warm-charcoal base (`#120E0B`) instead of violet/fuchsia glass-dark,
with an amber → coral → rose gradient (`#F2A93B → #FF6B4A → #F0466F`) standing
in for the old violet/fuchsia/cyan/emerald accents. Display type is
`Fraunces` (a warm, high-contrast serif — a deliberate contrast to the mono
labels), body copy is `Inter`, and eyebrows/badges/labels use `IBM Plex Mono`
to read like transmission/data readouts — a nod to the "voice becoming
signal" idea running through the whole curriculum (kids' communication
skills, amplified). Light mode swaps to a warm cream base
(`cream-50 #FBF6EE`) with the same accent gradient re-balanced for contrast.
Glassmorphism cards are preserved (translucent surface, blur, hairline
border, glow shadow on hover) — just recolored.

**Interactive background — `PatternBackground.jsx`**
Replaced the static blur-blob divs with a canvas "signal field": drifting
nodes wired into a live network, gently pushed by the pointer, with
connecting lines brightening near the cursor and a soft pulsing "listening"
ring following it — like a voice/audio visualizer reacting to you. Pure
canvas + `requestAnimationFrame`, no extra dependency. Respects
`prefers-reduced-motion` (falls back to a slower, denser, non-reactive
drift), stays at low opacity, sits at `-z-10`, and is fully
`pointer-events-none` so it never blocks the UI.

**Everything else** — component structure, prop shapes
(`GradePath({ grades })`, `GradeCard({ grade })`,
`ModuleList({ gradeNumber, modules })`, `ModuleRow({ gradeNumber, module, index })`),
the `variants.js` token names (`fadeUp`, `fadeIn`, `scaleIn`,
`staggerContainer`, `cardHover`, `slideInRight`, `drawerVariants`,
`pageTransition`), the GSAP hero-load + scroll-reveal module, the
alternating left/right desktop timeline with spine + dot markers, numbered
circular badges on `ModuleRow`, and the `ThemeContext` light/dark toggle
persisted to `localStorage` — all preserved exactly, just recolored and
retyped.

## Structure

```
src/
  context/ThemeContext.jsx      light/dark toggle, persisted
  lib/variants.js                shared Framer Motion variant tokens
  lib/gsapTimelines.js           hero load timeline + scroll-triggered reveals
  data/curriculum.js             Grade 3–9 curriculum content
  components/
    PatternBackground.jsx        interactive canvas "signal field"
    Header.jsx                   logo + theme toggle
    GlassCard.jsx                shared translucent surface
    Button.jsx                   primary / ghost / subtle variants
    GradePath.jsx                alternating timeline of GradeCards
    GradeCard.jsx                single grade summary card
    ModuleList.jsx                vertical timeline of ModuleRows
    ModuleRow.jsx                 numbered module row, expands to DetailBlock
    DetailBlock.jsx               per-class objective/activity/task/deliverable
  pages/
    Home.jsx                      hero + GradePath
    GradePage.jsx                  module list for one grade (redirects home if invalid)
    NotFound.jsx                   404
```
