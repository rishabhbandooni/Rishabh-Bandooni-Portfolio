# Rishabh Bandooni · Portfolio

**Live:** https://rishabh-bandooni.vercel.app

The personal site of **Rishabh Bandooni**, Senior Frontend Engineer in Delhi NCR (5+ years with React, Next.js and TypeScript).

One page, designed to read like a short story: who I am, how I work, three products I built and shipped, what I'm good with, how I use AI, where I've worked, and how to reach me. Every claim on it can be checked: each case study ends with things you can verify yourself on the live product.

---

## What's on the page

| Section | What it does |
| --- | --- |
| **Intro** | My title and a short description beside a drawn computer. On landing a hand waves from the screen, then its arm stretches down to the first project as you scroll. Hovering the computer sends the hand to nudge Resume; clicking it changes the app on screen. Stack chips jump to where I used each tool. |
| **Work** | PetuFit, LearnIT and Saanjali's Universe. Large, slightly angled phone and browser shots with scroll parallax, a strip of key facts under each, and the numbers that matter. |
| **Case studies** | Tap a project and its case study opens as its own page, rising into place with a short slide-up. Each has the problem, a decision log (what each choice gained and what it cost), the numbers, a "check it yourself" list and what's next. Every case study has a shareable address at `/work/<slug>`; "All work" returns to the same project card. |
| **How I work** | The line *"I care about the parts users never see but always feel"* lights up word by word as it comes into view. Beside it, three senior-level stories drawn as blueprints that sketch themselves: several brands flowing through validated config into one codebase, a pull request passing Vitest, end-to-end and visual checks before merge, and four Lighthouse scores filling to 90+. Pick a story with the tabs or the arrow keys. |
| **Experience** | Sigma World, Suzuki Digital, Webcubator and So City on a timeline whose line draws itself as you read. |
| **AI** | *Agents draft. Tests decide. I ship.* What I own (architecture and boundaries, security, the spec, review and the final call) set apart from where AI helps (drafts against my spec, research, scaffolding, a second opinion). Below it, AI features I built into products with their guardrails: PetuFit's coach runs server-side with validated answers and daily caps, LearnIT's hints time out and fall back to hand-written ones, and its curriculum went live only after 874 checks. |
| **Skills** | Grouped as sticky notes. Tap any skill to see where I used it, at work or in my own projects. |
| **Contact** | Email (with a small copy button), LinkedIn, GitHub and the résumé PDF. |

### Colour as you scroll

Every section is its own "world" with its own colours: periwinkle for *How I work*, green for PetuFit, blue for LearnIT, lavender for Saanjali's Universe, cream for skills, sage for AI, slate for experience, and warm clay for contact. There are no hard edges between sections. As you scroll, the whole page blends from one world into the next over about a screen's height, driven by your scroll position, so it feels like one page slowly changing colour. Neighbouring worlds stay in the same lightness family (soft pastels in light mode, deep tinted tones in dark mode), so nothing flashes.

### Light, dark or system

The button next to my name switches the theme: **System** (the default, follows your device), **Light** or **Dark**. Your choice is remembered, and a tiny script in `<head>` applies it before the first paint, so a saved theme never flashes.

### Finding your way

- **Header on phones:** the name sits top left and the theme switch top right. Scrolling down fades the name out; scrolling back up shows a compact "RB" that returns you to the top.
- **Back to top:** a small button appears only near the end of the page.
- **Sections:** each section's content fades up once as it comes into view, with ordinary native scrolling throughout (no snapping or scroll locking).
- **Wide screens:** a reading rail on the left. The dot follows your place, and you can drag it (it rubber-bands at the ends and lands where a flick points) or click a label.
- **Phones and tablets:** the rail becomes a small dock at the bottom.

---

## The three case studies

**PetuFit**, a fitness and Indian food app (React 19, Vite, Firebase, Gemini, MediaPipe)
- About 1,900 Indian foods searchable offline in a web worker, understanding words like *dahi*, *doodh* and *chawal*.
- Syncs Garmin, Apple Watch, Fitbit and Pixel Watch, and turns sleep, heart rate and HRV into a morning verdict: train as planned, go lighter, or rest.
- Health data is locked down. Tokens are encrypted with AES-256-GCM, the Apple Health key is stored only as a hash, phones can't write health data, and every reading is range-checked.
- An AI coach that proposes plans you approve. Form checks stay on the device. ₹0 a month to run.

**LearnIT**, a 52-week frontend interview-prep platform (Next.js 16, TypeScript, Firebase)
- Lessons, tests and solutions stay locked on the server until you sign in. Signed out, the content API refuses every request (`401`).
- Learner code runs in a web worker with a time limit, so an infinite loop can't freeze the tab.
- The curriculum was drafted by agents and gated by 874 automated checks: every solution passes its tests, and every starter fails them.

**Saanjali's Universe**, a 3D birthday gift (Next.js, React Three Fiber, WebGL)
- A solar system you scroll through, where each planet opens a room.
- The Moon is built from NASA's Lunar Reconnaissance Orbiter data, with its real size ratio, orbit shape and 5.145° orbital tilt. Its phases and earthshine come from the lighting instead of being animated.
- The site is private (made for one person, behind a gate), but the solar system itself is public to explore: https://saanjalis-lil-world.vercel.app/universe

---

## Built with

- **Next.js 16** (App Router, Cache Components). Every page is prerendered as static HTML.
- **React 19** and **TypeScript** (strict).
- **Motion** (the library behind Framer Motion) for scroll-linked parallax, entrances and the timeline.
- **Hand-written springs** (`src/lib/kit.ts`) for the rail and the skill cards. They use Apple-style response and damping, momentum projection and rubber-banding, and every animation can be interrupted mid-flight.
- **`next/image`** for responsive, optimised screenshots.
- **`next/font`**: Hanken Grotesk for headings, IBM Plex Mono for labels, the system font for reading.
- **Plain CSS** in one stylesheet (`src/app/globals.css`), organised by section.

### Sharing and search

- **Favicon and app icons:** an "RB" monogram (`favicon.ico`, `icon.png`, `apple-icon.png`) and a web app manifest.
- **Share cards:** a 1200×630 Open Graph image at `public/portfolio-share.png` and a Twitter image at `src/app/twitter-image.png`, both with alt text.
- **Search:** canonical URLs, `robots.txt`, `sitemap.xml`, and structured data (`Person`) describing who the site is about.
- **Lighthouse (production build):** 100 for Accessibility, Best Practices and SEO on mobile and desktop, and 100 for Performance on desktop.

### Care that doesn't show

- **Performance:** only `transform` and `opacity` are animated. Scroll work runs only while its section is on screen. No layout thrashing.
- **Accessibility:**
  - Everything works with a keyboard, with visible focus rings.
  - There's a skip link, and dialogs are labelled.
  - Esc closes popovers.
  - Status messages are announced to screen readers.
- **Reduced motion:** with *Reduce motion* turned on, parallax, springs and the word-by-word reveal are switched off and content simply appears.
- **Reduced transparency:** the glass surfaces become solid.

---

## Project structure

```
src/
  app/
    layout.tsx            fonts, metadata, theme script, name and theme switch
    twitter-image.png     Twitter share card, with alt text
    icon.png, apple-icon.png, favicon.ico, manifest.ts, robots.ts, sitemap.ts
    page.tsx              the one-page site, section by section
    work/[slug]/page.tsx  each case study as its own page
    globals.css           all styles, including the section colour "worlds"
  components/
    Rail.tsx              reading rail (desktop) and dock (mobile)
    World.tsx             blends the page colours by scroll position
    ThemeToggle.tsx       System / Light / Dark switch
    Reach.tsx             the hero computer, arm and hand
    StackChips.tsx        the stack chips in the hero
    Craft.tsx             "How I work": lit sentence and the self-drawing blueprints
    Header.tsx            name, RB monogram and theme switch
    BackToTop.tsx         back-to-top button near the end of the page
    Projects.tsx          project cards with parallax; each links to its case study
    CaseContent.tsx       the case study itself
    Skills.tsx            sticky-note skills with the "where I used it" card
    Lanes.tsx             the agents diagram in the AI section
    Timeline.tsx          experience timeline
    CopyEmail.tsx         copy-email button
    Reveal.tsx            section content entrance, once per page load
  data/
    site.ts               all the content: profile, projects, jobs, skills, where each skill was used
  lib/
    kit.ts                springs, momentum projection, rubber-banding
    worlds.ts             each section's light and dark colours
    theme.ts              theme storage and the pre-paint script
    url.ts                the site's public address
public/
  portfolio-share.png     Open Graph share card
  work/                   project screenshots
  resume.pdf              the résumé linked from the site
resume/
  resume.html             résumé source (print to PDF)
```

**To change any text, edit `src/data/site.ts`.** The page, the case studies and the skill cards all read from it.

---

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run lint     # ESLint
npm run build    # production build
npm start        # serve the production build
```

### Update the résumé PDF

`resume/resume.html` is the source. Print it to PDF with headless Chrome, then copy it to `public/` so the site serves the new version:

```bash
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=resume/Rishabh_Bandooni_Resume.pdf resume/resume.html
cp resume/Rishabh_Bandooni_Resume.pdf public/resume.pdf
```

---

## Deploy

The site deploys on Vercel with no settings to change:
- Framework: Next.js
- Build command: `next build`
- Environment variables: none needed. The site's address (used by share cards, canonical URLs and the sitemap) is `https://rishabh-bandooni.vercel.app`; if it ever moves to a custom domain, set `NEXT_PUBLIC_SITE_URL` to the new address.

Pushing to `main` triggers a production deploy.

---

## Contact

- Website: https://rishabh-bandooni.vercel.app
- Email: bandooni.rishabh99@gmail.com
- LinkedIn: https://www.linkedin.com/in/rishabh-bandooni
- GitHub: https://github.com/rishabhbandooni

© 2026 Rishabh Bandooni
