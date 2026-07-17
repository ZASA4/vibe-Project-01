# Todo: Portfolio "High-End" Upgrade

Four upgrades to the existing Portfolio UI: a Bento-grid Featured Projects section,
Framer Motion entrance animations, richer Certificate cards, and a Contact section.
New page order will be: Profile → Skills → **Featured Projects** → Certificates →
**Contact**.

## Decision — Contact section

Formspree, chosen by user. I can't create the Formspree account myself (account
creation is something only you can do), so the form will POST to an endpoint read from
a `VITE_FORMSPREE_ENDPOINT` env var, defaulted/placeholdered until you create a
Formspree form at https://formspree.io and drop the real endpoint into `.env`.

## Plan

### 1. Featured Projects (Bento Grid)

- [x] Add `Project` type + `projects` data (5 entries: Portfolio UI, CV Optimizer, Job
      Scraper, Cover Letter Gen, AI Agent) to `src/data/portfolio.ts` — each with name,
      one-line description, status (`in-progress` / `planned`), icon
- [x] Build `FeaturedProjectsSection`: 5 `Card`s in the bento layout shown below, using
      `Badge` for status
- [x] Wire into `App.tsx` between Skills and Certificates; add "Projects" anchor to
      `SiteHeader` nav (verified in-browser — layout matches the planned bento diagram)

### 2. Framer Motion entrance animations

- [x] Install `framer-motion`
- [x] Add a small reusable `FadeIn` wrapper (motion `div`, `whileInView`, fade + slight
      slide-up, `viewport={{ once: true }}`) used by each section and staggered across
      grid items (skills, projects, certificates)
- [x] Respect `prefers-reduced-motion` (Framer Motion's `MotionConfig
      reducedMotion="user"` at the app root) so motion-sensitive visitors don't get
      forced animation (verified in-browser: no console errors, all content settles to
      fully visible after animating in)

### 3. Enhanced Certificate cards

- [x] Extend `Certificate` type with a `description` field; update all 17 placeholder
      entries
- [x] Update card + dialog to show the logo/image prominently (already supported via
      `imageUrl`, with icon fallback) and the new description text in the dialog

### 4. Contact Me section (Formspree)

- [x] Install shadcn `input`, `textarea`, `label` components
- [x] Add `.env.example` with `VITE_FORMSPREE_ENDPOINT` placeholder; read it via
      `import.meta.env` in the form (plain `fetch` POST — no new form-state library,
      per "keep it simple" guidance)
- [x] Build `ContactSection`: name/email/message fields in a `Card`, submit button with
      loading/success/error state
- [x] Wire into `App.tsx` after Certificates (last section before the footer); add
      "Contact" anchor to `SiteHeader` nav (verified in-browser: layout is clean in
      light + dark mode, and submitting against the still-placeholder Formspree
      endpoint fails gracefully into the error state with no console errors, as
      expected until a real endpoint is added)

### Wrap-up

- [x] Run lint + build, then verify visually in-browser (animations, bento layout,
      certificate cards, contact section, light + dark mode)

## Review

All four upgrades are in, in the order Profile → Skills → **Featured Projects** →
Certificates → **Contact**.

**1. Featured Projects (Bento Grid).** New `Project` type + 5-entry data array in
`src/data/portfolio.ts`. `FeaturedProjectsSection` renders the flagship (Portfolio UI)
as a `row-span-2` tile with the other 4 tools in a 2×2 grid alongside it — matches the
diagram shown before coding. Status `Badge` distinguishes "In Progress" (solid) from
"Planned" (outline).

**2. Framer Motion.** Added one reusable `FadeIn` wrapper (`src/components/fade-in.tsx`)
— fade + slight slide-up, triggers via `whileInView` once per element — used by every
section and staggered across grid items (skills, projects, certificates). Wrapped the
whole app in `MotionConfig reducedMotion="user"` so anyone with
`prefers-reduced-motion` on gets no forced animation. Bundle size grew from ~95 KB to
~137 KB gzipped, which is the expected cost of Framer Motion — flag if that's a
concern.

**3. Enhanced Certificate cards.** `Certificate` now has a `description` field (all 17
placeholders updated); it's rendered in the detail `Dialog` below the title/issuer/date.
Kept a single `imageUrl` field for both the card thumbnail and the full dialog image
(covers "logo or certificate image") rather than adding separate logo/image fields —
simpler, and there's no real asset yet to justify splitting it.

**4. Contact Me (Formspree).** Installed shadcn `input`/`textarea`/`label`. Built
`ContactSection` — a plain native `<form>` (no new form-state library) that POSTs
`FormData` to `import.meta.env.VITE_FORMSPREE_ENDPOINT` with loading/success/error
states. **You still need to create a form at https://formspree.io and put its real
endpoint in a `.env` file** (see `.env.example`) — I can't create that account for you.
Verified the failure path is graceful: with the endpoint unset, submitting shows "Something
went wrong" with no console errors, rather than crashing.

**Small consistency fix along the way:** the hero's "Contact" button used to be an
instant `mailto:` link; now that there's a real Contact section, it scrolls to `#contact`
instead so there's one clear place for that action (the direct email is still there, as
a line inside the new section). Added a "Projects" and "Contact" anchor to the header
nav (now 5 items — Profile/Skills/Projects/Certificates/Contact).

**Verified:** `npm run lint` and `npm run build` clean throughout. Interactively
confirmed in-browser: bento layout matches the plan, no animation/console errors,
certificate dialogs show the new description, contact form renders correctly and fails
gracefully, all of the above checked in both light and dark mode.

**Next step is yours:** create the Formspree form and drop the endpoint into `.env` to
make the Contact form actually send.
