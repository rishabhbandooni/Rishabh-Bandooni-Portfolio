// Everything the site says, in one place. Facts come from the résumé and the real project repos.

export type Shot = { src: string; w: number; h: number; alt: string; label?: string };
export type Decision = { q: string; a: string; gain: string; cost: string };
export type Stat = { v: string; l: string };
export type Project = {
  slug: string; name: string; kind: string; hook: string; year: string;
  /** One short sentence for the homepage card; the detail lives in the case study. */
  summary: string; url: string; host: string; tone: string;
  imgs: Shot[]; tall?: boolean;
  /** A public page to explore when the live site itself is private. */
  peek?: { url: string; host: string };
  /** What the product does, shown before the decision log. */
  features?: { t: string; d: string }[]; line: string; built: string; role: string; stack: string[]; problem: string;
  decisions: Decision[]; proof: string[]; numbers: Stat[]; next: string;
};
export type Job = { company: string; role: string; dates: string; from: number; place: string; line: string; points: string[] };
export type SkillGroup = { t: string; d: string[] };

export const profile = {
  "name": "Rishabh Bandooni",
  "role": "Senior Frontend Engineer",
  "place": "Delhi NCR, India",
  "email": "bandooni.rishabh99@gmail.com",
  "links": {
    "github": "https://github.com/rishabhbandooni",
    "linkedin": "https://www.linkedin.com/in/rishabh-bandooni"
  },
  "headline": "I build interfaces people use every day, and the apps I wish already existed.",
  "intro": "I've been a frontend developer for 5+ years, on a car brand's site, a city guide, a hiring platform and a multi-brand app. Frontend is more than layout to me. I care how a product feels to use, from how fast it responds to how it moves.",
  "now": "Frontend at Sigma World",
  "belief": "I care about the details users may never notice but always feel, from fast load times and reliable state management to accessible interfaces."
};

export const projects: Project[] = [
  {
    "slug": "petufit",
    "name": "PetuFit",
    "kind": "Fitness & nutrition app",
    "year": "2026",
    "url": "https://petufit-8c7da.web.app",
    "host": "petufit-8c7da.web.app",
    "tone": "#1f2a1f",
    "imgs": [
      {
        "src": "/work/petufit/01-today.webp",
        "w": 828,
        "h": 1795,
        "label": "Today",
        "alt": "PetuFit home: a rest-day call from last night's sleep and HRV, and a 10-minute mobility session to start"
      },
      {
        "src": "/work/petufit/02-plan.webp",
        "w": 828,
        "h": 1795,
        "label": "Plan",
        "alt": "PetuFit plan: saved routines such as Upper A: Chest + Back and Lower A: Hinge + Hamstrings, in folders"
      },
      {
        "src": "/work/petufit/03-feed.webp",
        "w": 828,
        "h": 1795,
        "label": "Feed",
        "alt": "PetuFit feed: this week's protein challenge, a strength session from Garmin, and a logged workout to share"
      },
      {
        "src": "/work/petufit/04-ustaad.webp",
        "w": 828,
        "h": 1795,
        "label": "Ustaad",
        "alt": "Ustaad, the PetuFit coach: this week's training and food check-in, and plans to review"
      },
      {
        "src": "/work/petufit/05-exercises.webp",
        "w": 828,
        "h": 1795,
        "label": "Exercises",
        "alt": "PetuFit exercise library: 5,632 animated exercises, with filters for muscle, type and equipment"
      }
    ],
    "tall": true,
    "line": "Training and nutrition all in one app: log workouts and meals, sync four watch brands, and get a daily recommendation on how hard to train.",
    "hook": "Reads sleep and heart-rate data from your watch each morning and recommends whether to train, go lighter or rest.",
    "summary": "Workout logging, meal tracking and smartwatch data all in one app, with a daily recommendation on whether to train, go lighter or rest.",
    "built": "Built on the open-source openGym tracker. I made the home screen, cards and the simple and detailed views fully data-driven, added notifications, and added sync with Garmin, Apple Watch, Fitbit and Pixel Watch. Sleep, heart rate, HRV and steps feed a morning recommendation: train as planned, go lighter or rest.",
    "features": [
      {
        "t": "Fast workout logging",
        "d": "Sets, reps and weights with plate and dumbbell calculators, supersets, swipe to edit, a rest timer, and personal records flagged as they happen."
      },
      {
        "t": "Workouts from a photo",
        "d": "Photograph a workout written on a gym whiteboard or in a notebook, and the coach converts it into exercises and sets for review."
      },
      {
        "t": "Flexible food logging",
        "d": "Search about 1,900 foods offline, photograph a meal, describe it in a sentence, or scan a nutrition label. Every AI estimate can be edited before it is saved."
      },
      {
        "t": "An AI coach that proposes",
        "d": "Drafts a week of training and nutrition targets for approval, writes a weekly review, explains form-check results in plain language, and compares progress photos only on request."
      },
      {
        "t": "Daily readiness",
        "d": "Turns sleep, HRV and resting heart rate from your watch into a daily recommendation, and suggests a lighter week when a lift stalls."
      },
      {
        "t": "Visible progress",
        "d": "History, statistics, muscle balance, body measurements and side-by-side progress photos."
      },
      {
        "t": "Training with friends",
        "d": "A feed with reactions, chat and shared challenges."
      },
      {
        "t": "Two levels of detail",
        "d": "A Simple mode that shows only today and the week, and a Detailed mode with every tool. Available in 18 languages, installable and usable offline."
      }
    ],
    "role": "Product, design and engineering. Built on the open-source openGym.",
    "stack": [
      "React 19",
      "Vite",
      "Zustand",
      "Firebase",
      "Gemini",
      "MediaPipe",
      "Web Workers",
      "PWA"
    ],
    "problem": "The free tier of my workout app capped how many workouts I could log, and nutrition needed a separate app that handled home-cooked meals poorly. I wanted training and food in one place.",
    "decisions": [
      {
        "q": "Food search runs on the device",
        "a": "About 1,900 foods ship with the app and are searched in a Web Worker, so search is instant, works offline and understands everyday dish names.",
        "gain": "Instant, offline search at no cost",
        "cost": "The first visit downloads the food list. After that, search is instant."
      },
      {
        "q": "The coach proposes, the user approves",
        "a": "The Gemini coach drafts a week of workouts and nutrition targets, and nothing changes until you approve it. The AI food scanner works the same way: you can correct an estimate before it is saved.",
        "gain": "An incorrect estimate never reaches your log",
        "cost": "One extra tap to approve"
      },
      {
        "q": "Health data protected at rest",
        "a": "Garmin keys and Google tokens are encrypted with AES-256-GCM before they are stored, and the Apple Health key is kept only as a SHA-256 hash. Security rules let you read your own health data, but only the server can write it. Google sign-in uses a one-time state that expires in ten minutes, and every reading is range-checked, so an invalid value is discarded instead of saved.",
        "gain": "A leaked database dump contains no usable keys",
        "cost": "Rotating the master secret means reconnecting each watch"
      },
      {
        "q": "Form checks stay on the device",
        "a": "MediaPipe pose detection loads only when you open the form check, and the video never leaves the phone.",
        "gain": "Privacy, and no server cost",
        "cost": "A lighter model than a server could run"
      },
      {"q": "AI output is validated before use", "a": "Every model response is parsed and range-checked on the server before the app sees it. A malformed response becomes a clear error, not bad data in your log. The model receives a short profile summary, never your full history.", "gain": "Wrong numbers never reach a log, and requests stay small and inexpensive", "cost": "More validation code for every new AI feature"},
      {"q": "One app for beginners and experienced lifters", "a": "Simple and Detailed modes share the same logging screen and data. Only the home screen and navigation change, and switching never alters what you have logged.", "gain": "New users are not overwhelmed, and experienced lifters keep every tool", "cost": "Two home layouts to design and test"},
      {"q": "Test coverage that supports change", "a": "518 test files cover the app and the server functions: logging edge cases such as plates, supersets and swipes, the coach’s failure paths, and the health-data parsers.", "gain": "Large screens can be refactored without breaking anyone’s training log", "cost": "Writing tests alongside every feature takes time"}
    ],
    "proof": [
      "Open the guest app, turn on airplane mode and search for a food. Results still appear.",
      "Ask the coach for a plan. Nothing is saved until you approve it.",
      "Try writing to another user’s health data from the browser console. The security rules reject it."
    ],
    "numbers": [
      {
        "v": "~1,900",
        "l": "foods, searchable offline"
      },
      {
        "v": "4",
        "l": "watch brands synced: Garmin, Apple, Fitbit, Pixel"
      },
      {
        "v": "₹0",
        "l": "monthly running cost"
      }
    ],
    "next": "A shared challenges view for training with friends."
  },
  {
    "slug": "learnit",
    "name": "LearnIT",
    "kind": "Interview-prep platform",
    "year": "2026",
    "url": "https://learnit-nine.vercel.app",
    "host": "learnit-nine.vercel.app",
    "tone": "#e4e7f3",
    "imgs": [
      {
        "src": "/work/learnit/01-today.webp",
        "w": 828,
        "h": 1795,
        "label": "Today",
        "alt": "LearnIT today: the next lesson, a study timer and today's plan"
      },
      {
        "src": "/work/learnit/02-tracks.webp",
        "w": 828,
        "h": 1795,
        "label": "Tracks",
        "alt": "LearnIT tracks: Revise, DSA and JavaScript and Web, each with its lessons, problems and progress"
      },
      {
        "src": "/work/learnit/03-practice.webp",
        "w": 828,
        "h": 1795,
        "label": "Practice",
        "alt": "LearnIT practice workspace: a problem, a code editor, and Run tests and Save attempt buttons"
      },
      {
        "src": "/work/learnit/04-roadmap.webp",
        "w": 828,
        "h": 1795,
        "label": "Roadmap",
        "alt": "LearnIT roadmap: 52 weeks in phases, with the current phase and its study weeks"
      },
      {
        "src": "/work/learnit/05-calendar.webp",
        "w": 828,
        "h": 1795,
        "label": "Calendar",
        "alt": "LearnIT calendar: each day's problems, with missed, partly done and finished days marked"
      }
    ],
    "hook": "Lessons, tests and solutions are served only to signed-in users, so answers cannot be read from the page.",
    "summary": "A 52-week frontend interview plan where every coding problem runs against real tests in the browser, and answers unlock only after sign-in.",
    "line": "A 52-week frontend interview plan with lessons, quizzes and coding problems that run against real tests in the browser.",
    "built": "Combines lessons, quizzes, coding problems, spaced re-solves and timed machine-coding rounds in a single daily plan.",
    "features": [
      {
        "t": "A single daily plan",
        "d": "52 weeks on a calendar. Each day already lists the lesson, quiz and problems, so there is nothing to decide."
      },
      {
        "t": "Lessons with recall quizzes",
        "d": "Short, interview-level quizzes after each lesson test what you retained instead of asking you to re-read."
      },
      {
        "t": "Real code, real tests",
        "d": "A CodeMirror editor runs your solution against real tests in the browser, with helpers for linked lists, trees and fake timers."
      },
      {
        "t": "Spaced re-solves",
        "d": "Solved problems return from a blank file after 3 and 21 days and are scheduled into the plan automatically."
      },
      {
        "t": "Machine-coding rounds",
        "d": "Timed UI build tasks with a checklist, modelled on real frontend interview rounds."
      },
      {
        "t": "Hints that teach",
        "d": "Levelled hints that never include code, so you still write the solution yourself."
      },
      {
        "t": "Submit on LeetCode",
        "d": "For problems that exist on LeetCode, a passing solution is adapted to LeetCode’s function signature and copied in one click, with a link to the matching problem."
      },
      {
        "t": "Keyboard-first",
        "d": "Run, check and move between problems without reaching for the mouse."
      }
    ],
    "role": "Product, design, engineering and the curriculum pipeline.",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Firebase",
      "Web Workers",
      "Vitest",
      "Vercel"
    ],
    "problem": "Most preparation sites either overwhelm you with problems or teach without context. I wanted one structured daily plan that requires solving a problem, not just reading its answer.",
    "decisions": [
      {
        "q": "Answers stay on the server",
        "a": "Lessons, tests and solutions are never included in the client bundle. The browser fetches them from an API that verifies a Firebase ID token on every request.",
        "gain": "Signed-out visitors cannot read a single answer",
        "cost": "One extra request after sign-in. With ETag revalidation, a returning tab receives a 304 instead of downloading about 226 KB again."
      },
      {
        "q": "Learner code runs in a Web Worker",
        "a": "Code runs in a Web Worker with a time limit, plus helpers for linked lists, trees and fake timers, so functions such as debounce and Promise.all are tested on how they behave.",
        "gain": "An infinite loop cannot freeze the tab",
        "cost": "Workers cannot access the DOM, so DOM problems become build tasks with a checklist"
      },
      {
        "q": "AI drafts, a validator decides",
        "a": "Research agents produced sourced reports, I turned them into a brief, and writer agents drafted the weeks. Nothing ships unless it passes 874 checks: every solution passes its own tests and every starter fails them.",
        "gain": "52 weeks of content I can trust",
        "cost": "Slower than letting a model write freely"
      },
      {"q": "Hints that teach rather than answer", "a": "Hints come in levels and never include code. A model writes them on demand with an 8-second limit; if it is slow or unavailable, the hand-written hint for that level appears instead.", "gain": "Practice never stalls on a slow model, and no one is handed the answer", "cost": "Every problem needs hand-written hints as the fallback"},
      {"q": "Retrieval over re-reading", "a": "Based on spacing research, solved problems return from a blank file after 3 and 21 days, and the scheduler fits them into the daily plan.", "gain": "You prove you can still solve a problem, not just recognise it", "cost": "Some days include a re-solve on top of new work"}
    ],
    "proof": [
      "Signed out, open any lesson URL. Only the sign-in screen appears.",
      "Call /api/curriculum without a token. It returns 401."
    ],
    "numbers": [
      {
        "v": "874",
        "l": "automated checks on the content"
      },
      {
        "v": "1 click",
        "l": "to copy a passing solution to LeetCode"
      },
      {
        "v": "52",
        "l": "weeks, with re-solves at 3 and 21 days"
      }
    ],
    "next": "Recommend the next problem from the learner’s weakest pattern, and add a practice list to browse."
  },
  {
    "slug": "saanjali",
    "name": "Saanjali's Universe",
    "kind": "Interactive 3D gift",
    "hook": "The Moon is rendered from NASA elevation and colour data, so its phases and earthshine come from real lighting, not animation.",
    "summary": "An interactive 3D solar system built as a birthday gift, with a Moon rendered from NASA data and a themed room behind every planet.",
    "year": "2026",
    "url": "https://saanjalis-lil-world.vercel.app",
    "host": "saanjalis-lil-world.vercel.app",
    "peek": { "url": "https://saanjalis-lil-world.vercel.app/universe", "host": "saanjalis-lil-world.vercel.app/universe" },
    "tone": "#16141c",
    "imgs": [
      {
        "src": "/work/saanjali/solar-system.webp",
        "w": 1800,
        "h": 1024,
        "label": "Solar system",
        "alt": "Saanjali's Universe: the solar system, with the Sun at the centre and the planets in orbit"
      },
      {
        "src": "/work/saanjali/earth.webp",
        "w": 1800,
        "h": 1024,
        "label": "Earth",
        "alt": "Saanjali's Universe: Earth at the centre of the scene, with its city lights and name panel"
      },
      {
        "src": "/work/saanjali/moon.webp",
        "w": 1800,
        "h": 1024,
        "label": "Moon",
        "alt": "Saanjali's Universe: the Moon, half lit, with its name panel below"
      },
      {
        "src": "/work/saanjali/jupiter.webp",
        "w": 1800,
        "h": 1024,
        "label": "Jupiter",
        "alt": "Saanjali's Universe: Jupiter, banded and glowing, with its name panel below"
      }
    ],
    "line": "An interactive solar system built as a birthday gift. Each planet opens a room themed around something the recipient loves.",
    "built": "Scrolling moves through space, and the planets open into a cinema, a library, a music observatory and a wardrobe. The Moon is built from NASA Lunar Reconnaissance Orbiter data, Pluto uses the New Horizons colour map, and the view zooms out to a black hole and the Milky Way.",
    "features": [
      {
        "t": "Scroll-driven navigation",
        "d": "Scrolling moves the camera from planet to planet. Selecting one flies the camera in before its room opens."
      },
      {
        "t": "Each planet is a room",
        "d": "A cinema, a library, a sound observatory, a wardrobe, and two silent animated short films that advance as you scroll."
      },
      {
        "t": "A Moon built from NASA data",
        "d": "Colour from NASA’s LROC mosaic and relief from the LRO laser altimeter. Lit by the same Sun as Earth, so phases, earthshine and libration occur naturally."
      },
      {
        "t": "Zoom out to the galaxy",
        "d": "Past Pluto in its New Horizons colours to a black hole and the Milky Way, with a light-years-from-home readout inspired by NASA Eyes."
      },
      {
        "t": "Real content inside",
        "d": "Films from TMDB, books from Google Books, and music from Spotify with lyrics, curated for one person."
      },
      {
        "t": "Private by design",
        "d": "A word-puzzle gate followed by a password. The solar system itself is public to explore."
      }
    ],
    "role": "Concept, art direction, 3D and engineering.",
    "stack": [
      "Next.js",
      "React Three Fiber",
      "WebGL",
      "GLSL",
      "Firebase"
    ],
    "problem": "The brief: it had to feel handcrafted, run smoothly on an ordinary laptop and open for exactly one visitor.",
    "decisions": [
      {
        "q": "Scientific Moon, cinematic planets",
        "a": "The Moon uses NASA’s LROC colour mosaic and a relief map from LRO’s laser altimeter, with its real size ratio (0.2727), eccentricity (0.0549), orbital tilt (5.145°) and spin-axis tilt (1.54°). It is lit by the same Sun as Earth, so phases, the terminator, earthshine and libration emerge from the maths rather than animation. The planets keep their true order but use compressed distances; at real scale, Neptune would never appear to move.",
        "gain": "Accurate where it matters, and still compelling to fly through",
        "cost": "Two sets of rules in one scene, so the code documents which applies where"
      },
      {
        "q": "Private, but playful",
        "a": "A Wordle-style word gate followed by a password. A single controller decides who gets in, so every new room is protected by default.",
        "gain": "Adding a planet needs no extra gate code",
        "cost": "More design work up front"
      },
      {
        "q": "Scroll controls the camera",
        "a": "Scrolling moves the camera between planets, and selecting one starts a flight before its page opens.",
        "gain": "The visitor sets the pace",
        "cost": "Scroll-driven 3D needs a careful frame budget"
      },
      {"q": "A Moon that holds up close", "a": "Relief normals are computed at the source’s full resolution and only then downsampled, so the surface keeps its real slopes instead of looking smooth.", "gain": "Craters and terrain hold up when the camera gets close", "cost": "Heavier preprocessing of the textures"},
      {"q": "Testing what unit tests cannot see", "a": "Headless probe scripts fly the camera through a shot list and grade Earth’s and Mars’s terrain, so a visual regression is caught before release.", "gain": "3D changes ship with evidence, not just a glance", "cost": "Shot lists to maintain as scenes change"}
    ],
    "proof": [
      "The gate is private by design. I am happy to walk you through it on a call.",
      "Open the public universe and scroll to fly from planet to planet. Hover over a planet to see it respond, and find the Moon."
    ],
    "numbers": [
      {
        "v": "5.145°",
        "l": "the Moon's real orbital tilt, from NASA data"
      },
      {
        "v": "6",
        "l": "rooms behind the planets"
      },
      {
        "v": "1",
        "l": "intended visitor"
      }
    ],
    "next": "Complete as a gift. The scroll and 3D techniques carry into future projects."
  }
];

export const experience: Job[] = [
  {
    "company": "Sigma World",
    "role": "Frontend Developer",
    "dates": "Jul 2026 – now",
    "from": 2026,
    "place": "Noida",
    "line": "iLotto, a white-label casino and lottery platform: one Next.js 16 codebase serving several operator brands.",
    "points": [
      "Ship brand redesigns through per-brand config files validated with Zod, theme CSS variables and CSS Modules, so a change for one brand never leaks into another.",
      "Built real-time live chat on Socket.IO: typing indicators, status updates, automatic reconnection and one merged message history.",
      "Built wallet, KYC and lottery flows (mobile-money deposits and withdrawals, document upload, number picking, results) on TypeScript types generated from the OpenAPI spec.",
      "Added a support ticketing module with threaded replies, filters, search and server-side pagination.",
      "Added 5 languages with next-intl. Maintain Playwright, visual-regression and Vitest suites that run on every pull request."
    ]
  },
  {
    "company": "Suzuki Digital",
    "role": "Software Engineer, Frontend",
    "dates": "Jul 2025 – Jul 2026",
    "from": 2025,
    "place": "Gurugram",
    "line": "CMS-driven features for Suzuki's automotive websites.",
    "points": [
      "Built car model management, CTA and popup modules, a content scheduler, and blog, news and timeline pages in React and Next.js.",
      "Built lead-form validation for international sites: phone and OTP rules for each country, consent handling and dependent dropdowns.",
      "Fixed CMS publishing issues: image upload and cropping, bulk media uploads, alt-text validation, preview mismatches.",
      "Cut load times on media-heavy pages with lazy loading and smaller bundles, and used memory profiling to fix build stability."
    ]
  },
  {
    "company": "Webcubator",
    "role": "Frontend Developer",
    "dates": "Mar 2024 – Jun 2025",
    "from": 2024,
    "place": "Remote",
    "line": "Performance work, a recruitment platform, and my first time leading developers.",
    "points": [
      "Raised the mtap NFC platform to 90+ in all four Lighthouse categories with SSR, image compression, lazy loading and structured data.",
      "Built a recruitment platform in Next.js from scratch for 3 user types: NextAuth and JWT auth, role-based routes, a server-rendered dashboard per role, Redux Toolkit.",
      "Led 2 frontend developers: code review standards, component guidelines and a Git branching workflow.",
      "Built a React admin dashboard for onboarding, leave, attendance and billing."
    ]
  },
  {
    "company": "So City",
    "role": "Frontend Developer",
    "dates": "Sep 2021 – Mar 2024",
    "from": 2021,
    "place": "Gurugram",
    "line": "The only frontend engineer behind so.city, a city-guide media site.",
    "points": [
      "Owned the whole React codebase for 2.5 years, from features to performance and bug fixes.",
      "Rebuilt the main site with server-side rendering, a new component structure and optimised assets to improve FCP and LCP.",
      "Built an engagement dashboard the editorial team used to decide what to publish."
    ]
  }
];

export const skills: SkillGroup[] = [
  {
    "t": "Languages",
    "d": [
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS"
    ]
  },
  {
    "t": "Frameworks",
    "d": [
      "React",
      "Next.js",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "CSS Modules",
      "Zod",
      "next-intl"
    ]
  },
  {
    "t": "Real time & auth",
    "d": [
      "Socket.IO",
      "WebSockets",
      "REST",
      "OpenAPI",
      "NextAuth",
      "JWT",
      "Firebase Auth",
      "Role-based access"
    ]
  },
  {
    "t": "Testing",
    "d": [
      "Playwright",
      "Vitest",
      "Jest",
      "React Testing Library",
      "Visual regression"
    ]
  },
  {
    "t": "Performance",
    "d": [
      "Core Web Vitals",
      "Lighthouse",
      "SSR",
      "Code splitting",
      "Lazy loading",
      "Web Workers",
      "PWAs",
      "Accessibility"
    ]
  },
  {
    "t": "AI engineering",
    "d": [
      "Multi-agent workflows",
      "Claude Code",
      "Codex",
      "Prompt & spec writing",
      "Research agents",
      "Gemini API",
      "Verification gates"
    ]
  },
  {
    "t": "3D & motion",
    "d": [
      "React Three Fiber",
      "WebGL",
      "MediaPipe"
    ]
  },
  {
    "t": "Tools",
    "d": [
      "Git",
      "GitHub Actions",
      "Vite",
      "Vercel",
      "Firebase",
      "AWS S3"
    ]
  }
];

/** Where each skill was used, matched to the résumé: work first, then projects. Shown when someone taps a skill. */
export const uses: Record<string, [string, string][]> = {
  "JavaScript": [
    [
      "So City",
      "The whole React codebase for 2.5 years"
    ],
    [
      "Webcubator",
      "A React admin dashboard for onboarding, leave, attendance and billing"
    ],
    [
      "LearnIT",
      "A test runner with helpers for linked lists, trees and fake timers"
    ]
  ],
  "TypeScript": [
    [
      "Sigma World",
      "Wallet, KYC and lottery flows on types generated from OpenAPI"
    ],
    [
      "LearnIT",
      "The whole app, in strict mode"
    ]
  ],
  "HTML": [
    [
      "Webcubator",
      "Structured data that helped take mtap above 90 in every Lighthouse category"
    ],
    [
      "So City",
      "A server-rendered rebuild of the main site"
    ]
  ],
  "CSS": [
    [
      "Sigma World",
      "Theme variables and CSS Modules that re-skin one codebase per brand"
    ],
    [
      "So City",
      "A new component structure for the main site"
    ],
    [
      "Saanjali's Universe",
      "Scroll-driven transitions between rooms"
    ]
  ],
  "React": [
    [
      "Sigma World",
      "The iLotto player app, React 19"
    ],
    [
      "Suzuki Digital",
      "CMS features for car models, popups, scheduling and news"
    ],
    [
      "Webcubator",
      "A React admin dashboard for onboarding, leave, attendance and billing"
    ],
    [
      "So City",
      "Sole owner of the React codebase for 2.5 years"
    ],
    [
      "PetuFit",
      "A React 19 PWA"
    ],
    [
      "LearnIT",
      "React 19 on the Next.js App Router"
    ]
  ],
  "Next.js": [
    [
      "Sigma World",
      "One Next.js 16 codebase for several operator brands"
    ],
    [
      "Suzuki Digital",
      "CMS-driven pages for Suzuki's car sites"
    ],
    [
      "Webcubator",
      "A recruitment platform for 3 user types"
    ],
    [
      "LearnIT",
      "App Router with server-only content"
    ]
  ],
  "Redux Toolkit": [
    [
      "Webcubator",
      "State for the 3-role recruitment platform"
    ]
  ],
  "Zustand": [
    [
      "PetuFit",
      "App state, persisted on the device"
    ],
    [
      "LearnIT",
      "A progress store synced to Firestore"
    ]
  ],
  "Tailwind CSS": [
    [
      "LearnIT",
      "Design tokens with Tailwind v4"
    ]
  ],
  "CSS Modules": [
    [
      "Sigma World",
      "Brand styles that never leak between operators"
    ]
  ],
  "Zod": [
    [
      "Sigma World",
      "Validates every per-brand config file"
    ]
  ],
  "next-intl": [
    [
      "Sigma World",
      "5 languages across the player app"
    ]
  ],
  "Socket.IO": [
    [
      "Sigma World",
      "Live chat with one merged message history"
    ]
  ],
  "WebSockets": [
    [
      "Sigma World",
      "Real-time chat status and updates"
    ]
  ],
  "REST": [
    [
      "Sigma World",
      "Wallet, KYC and lottery APIs"
    ],
    [
      "Suzuki Digital",
      "CMS APIs for car models, popups and scheduling"
    ]
  ],
  "OpenAPI": [
    [
      "Sigma World",
      "TypeScript types generated from the spec"
    ]
  ],
  "NextAuth": [
    [
      "Webcubator",
      "Sign-in for the recruitment platform's 3 user types"
    ]
  ],
  "JWT": [
    [
      "Webcubator",
      "Session tokens with role checks"
    ]
  ],
  "Firebase Auth": [
    [
      "LearnIT",
      "ID tokens checked on every content request"
    ],
    [
      "PetuFit",
      "Google and email sign-in"
    ]
  ],
  "Role-based access": [
    [
      "Webcubator",
      "Role-based routes and a server-rendered dashboard per role"
    ]
  ],
  "Playwright": [
    [
      "Sigma World",
      "End-to-end tests in GitHub Actions"
    ]
  ],
  "Vitest": [
    [
      "Sigma World",
      "Unit tests in GitHub Actions"
    ],
    [
      "LearnIT",
      "An 874-check validator for the curriculum"
    ]
  ],
  "Jest": [],
  "React Testing Library": [],
  "Visual regression": [
    [
      "Sigma World",
      "Catches a brand's layout breaking before merge"
    ]
  ],
  "Core Web Vitals": [
    [
      "So City",
      "Improved FCP and LCP with a server-rendered rebuild"
    ],
    [
      "Suzuki Digital",
      "Faster media-heavy pages"
    ]
  ],
  "Lighthouse": [
    [
      "Webcubator",
      "mtap above 90 in all four categories"
    ],
    [
      "LearnIT",
      "98 on mobile for the landing page"
    ]
  ],
  "SSR": [
    [
      "So City",
      "Rebuilt the main site with server rendering"
    ],
    [
      "Webcubator",
      "A server-rendered dashboard per role"
    ]
  ],
  "Code splitting": [
    [
      "Suzuki Digital",
      "Smaller bundles on media-heavy pages"
    ],
    [
      "PetuFit",
      "Pose detection loads only when it's opened"
    ]
  ],
  "Lazy loading": [
    [
      "Suzuki Digital",
      "Faster media-heavy pages"
    ],
    [
      "Webcubator",
      "Part of mtap's 90+ Lighthouse scores"
    ],
    [
      "PetuFit",
      "MediaPipe loads only when it's needed"
    ]
  ],
  "Web Workers": [
    [
      "LearnIT",
      "Runs learner code in a sandbox with a time limit"
    ],
    [
      "PetuFit",
      "Offline search across about 1,900 foods"
    ]
  ],
  "PWAs": [
    [
      "PetuFit",
      "Installable and works offline"
    ]
  ],
  "Accessibility": [
    [
      "Webcubator",
      "mtap above 90 for accessibility in Lighthouse"
    ],
    [
      "LearnIT",
      "A keyboard-first practice workspace"
    ]
  ],
  "Multi-agent workflows": [
    [
      "LearnIT",
      "Research, writer and review agents built 52 weeks of content"
    ],
    [
      "Daily work",
      "Agents in parallel on separate files, with me as reviewer"
    ]
  ],
  "Claude Code": [
    [
      "LearnIT",
      "Agent runs gated by tests, types and a custom validator"
    ],
    [
      "Daily work",
      "Scoped tasks with a written brief, reviewed change by change"
    ]
  ],
  "Codex": [
    [
      "Daily work",
      "A second agent for parallel tasks and independent review"
    ]
  ],
  "Prompt & spec writing": [
    [
      "LearnIT",
      "A written brief that set the rules, quality bar and scope for every agent"
    ]
  ],
  "Research agents": [
    [
      "LearnIT",
      "Agents that read primary sources on how frontend interviews work"
    ]
  ],
  "Gemini API": [
    [
      "PetuFit",
      "An AI coach that proposes plans, and an AI food scanner"
    ],
    [
      "LearnIT",
      "Hints with a time limit and a written fallback"
    ]
  ],
  "Verification gates": [
    [
      "LearnIT",
      "Every solution must pass its tests and every starter must fail them"
    ]
  ],
  "React Three Fiber": [
    [
      "Saanjali's Universe",
      "A scroll-driven solar system"
    ]
  ],
  "WebGL": [
    [
      "Saanjali's Universe",
      "A Moon lit from NASA elevation and colour data, with real phases"
    ]
  ],
  "MediaPipe": [
    [
      "PetuFit",
      "On-device pose detection for form checks"
    ]
  ],
  "Git": [
    [
      "Webcubator",
      "Set up the team's Git workflow"
    ]
  ],
  "GitHub Actions": [
    [
      "Sigma World",
      "Playwright, visual regression and Vitest on every pull request"
    ]
  ],
  "Vite": [
    [
      "PetuFit",
      "Build and dev server"
    ]
  ],
  "Vercel": [
    [
      "LearnIT",
      "Hosting"
    ],
    [
      "Saanjali's Universe",
      "Hosting"
    ]
  ],
  "Firebase": [
    [
      "PetuFit",
      "Security rules so only the server writes health data"
    ],
    [
      "LearnIT",
      "Auth and Firestore"
    ]
  ],
  "AWS S3": []
};

/** How I work with AI: I own the system and the decisions; AI speeds up the drafting. */
export const aiOwn: { t: string; d: string }[] = [
  { t: "Architecture and boundaries", d: "What runs on the server, what reaches the browser, and how the code is split into modules an agent can't tangle." },
  { t: "Security", d: "Model keys and user tokens stay on the server, every request is authenticated, and model output is validated before anything uses it." },
  { t: "The spec", d: "Rules, quality bar, examples and what's out of scope, written before any agent touches code." },
  { t: "Review and the final call", d: "I read every diff, run it, measure it and decide what ships." },
];
export const aiHelps: string[] = [
  "Drafting code against my spec, several agents in parallel on separate files",
  "Research with sources I can check",
  "Boilerplate, test scaffolding and first drafts of content",
  "A second opinion in code review",
];
/** AI features I built into products, and the guardrails around them. */
export const aiBuilt: { where: string; t: string; d: string }[] = [
  { where: "PetuFit coach", t: "The model proposes, people decide", d: "Gemini runs only in server functions with a secret key. Every answer is checked before the app sees it, nothing is saved until you approve it, and daily caps per person (10 coach chats, 15 food scans) keep it free to run." },
  { where: "LearnIT hints", t: "Fails gracefully", d: "Hints never contain code. The model gets 8 seconds; if it's slow or missing, learners get the hand-written hint instead." },
  { where: "LearnIT curriculum", t: "Gated by tests", d: "Research agents, then my brief, then writer agents. Nothing went live until 874 checks passed: every solution passes its tests and every starter fails them." },
];

/** Three senior-level stories, shown as self-drawing blueprints in "How I work". Every line comes from the résumé. */
export type CraftItem = { area: string; big: string; unit: string; sub: string; title: string; body: string; where: string[] };
export const craft: CraftItem[] = [
  {
    area: "Architecture", big: "1", unit: "codebase", sub: "several brands · 5 languages",
    title: "Many brands, one codebase",
    body: "Each operator brand is a config file validated with Zod, plus theme variables and CSS Modules. A redesign for one brand ships without touching the others.",
    where: ["Sigma World", "Next.js 16", "Zod"],
  },
  {
    area: "Quality", big: "Every", unit: "pull request", sub: "Playwright · visual regression · Vitest",
    title: "Every pull request proves itself",
    body: "End-to-end tests, visual regression and Vitest run on every pull request in GitHub Actions, on TypeScript types generated from the OpenAPI spec. A broken layout is caught before merge, and a changed endpoint fails the build.",
    where: ["Sigma World", "Playwright", "OpenAPI"],
  },
  {
    area: "Performance", big: "90+", unit: "Lighthouse", sub: "in all four categories on mtap",
    title: "Fast on the phones people actually use",
    body: "Server rendering, compressed images, lazy loading and structured data took mtap above 90 in every Lighthouse category. I rebuilt So City with SSR to improve FCP and LCP, and made Suzuki's media-heavy pages lighter.",
    where: ["Webcubator", "So City", "Suzuki Digital"],
  },
];
