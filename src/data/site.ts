// Everything the site says, in one place. Facts come from the résumé and the real project repos.

export type Shot = { src: string; w: number; h: number; alt: string };
export type Decision = { q: string; a: string; gain: string; cost: string };
export type Stat = { v: string; l: string };
export type Project = {
  slug: string; name: string; kind: string; hook: string; year: string; url: string; host: string; tone: string;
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
  "intro": "5+ years of shipping React and Next.js: a lottery platform that serves several brands from one codebase, Suzuki's CMS, a recruitment platform and a city guide. Outside work, I build and ship my own products end to end.",
  "now": "Frontend at Sigma World",
  "belief": "I care about the parts users never see but always feel: how fast it loads, state that never lies, and interfaces that still work with a keyboard."
};

export const projects: Project[] = [
  {
    "slug": "petufit",
    "name": "PetuFit",
    "kind": "Fitness & Indian food app",
    "year": "2026",
    "url": "https://petufit-8c7da.web.app",
    "host": "petufit-8c7da.web.app",
    "tone": "#1f2a1f",
    "imgs": [
      {
        "src": "/work/petufit-today.webp",
        "w": 828,
        "h": 1740,
        "alt": "PetuFit home screen: Ready to train, last night’s sleep and HRV from Garmin, and today’s workout"
      },
      {
        "src": "/work/petufit-workout.webp",
        "w": 828,
        "h": 1740,
        "alt": "A logged PetuFit workout with heart rate, calories and every exercise’s sets"
      }
    ],
    "tall": true,
    "line": "Workouts and home food in one app. I wanted to log bench press and dal-roti in the same place.",
    "hook": "Knows what a katori of dal is, and reads your Garmin to tell you whether to train today.",
    "built": "I started from the open-source openGym tracker and built on it. The home screen, cards and the simple and detailed views are all driven by data. I added notifications, and sync with Garmin, Apple Watch, Fitbit and Pixel Watch: sleep, heart rate, HRV and steps become a morning verdict to train as planned, go lighter or rest.",
    "features": [
      {
        "t": "Log a workout in seconds",
        "d": "Sets, reps and weights with plate and dumbbell helpers, supersets, swipe to edit, a rest timer, and personal records flagged the moment you lift them."
      },
      {
        "t": "Snap a whiteboard",
        "d": "Photograph a workout written on a gym board or in a notebook, and the coach reads it into exercises and sets for you to check."
      },
      {
        "t": "Log food the way you'd say it",
        "d": "Search about 1,900 Indian foods offline (dahi, chawal, doodh), snap a photo of your plate, describe a meal in a sentence, or scan a packet's nutrition label. Every AI estimate is editable before it's saved."
      },
      {
        "t": "Ustaad, the AI coach",
        "d": "Drafts a week of training and food targets for you to approve, writes a Sunday review, explains form-check angles in plain words, and compares progress photos only when you ask."
      },
      {
        "t": "Knows when to push",
        "d": "Turns sleep, HRV and resting heart rate from your watch into a morning call: train as planned, go lighter or rest. It also spots a stalled lift and suggests a lighter week."
      },
      {
        "t": "Progress you can see",
        "d": "History, stats, muscle balance, measurements and side-by-side progress photos."
      },
      {
        "t": "Train with friends",
        "d": "A feed with cheers, chats and shared challenges."
      },
      {
        "t": "For beginners and lifters",
        "d": "A Simple mode that shows only today and the week, a Detailed mode with every tool, 18 languages, installable and offline."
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
    "problem": "I hit Hevy's limit on free workouts, and I still had to open another app to log lunch. Most food apps don't know what a katori of dal is.",
    "decisions": [
      {
        "q": "Search food on the phone, not through an API",
        "a": "About 1,900 Indian foods ship with the app and are searched in a web worker, so it works offline and understands words like doodh, dahi and chawal.",
        "gain": "Instant search that works offline and costs nothing",
        "cost": "The first visit downloads the list. After that, search is instant."
      },
      {
        "q": "The coach suggests, you decide",
        "a": "The Gemini coach drafts a week of workouts and food targets, and you approve them before anything changes. The AI food scanner works the same way: you can correct the estimate first.",
        "gain": "A bad guess never ends up in your log",
        "cost": "One extra tap to approve"
      },
      {
        "q": "Health data nobody else can touch",
        "a": "Garmin keys and Google tokens are sealed with AES-256-GCM before they're stored. The Apple Health key is kept only as a SHA-256 hash. Security rules let you read your own health data, and no phone can write it: only the server can. Google sign-in uses a one-time state that expires in ten minutes, and every reading is range-checked, so a bad value is dropped instead of saved.",
        "gain": "A leaked database dump has no usable keys in it",
        "cost": "Rotating the master secret means reconnecting each watch"
      },
      {
        "q": "Form checks stay on the device",
        "a": "MediaPipe pose detection loads only when you open the form check, and the video never leaves the phone.",
        "gain": "Privacy, and no server bill",
        "cost": "A lighter model than a server would give me"
      },
      {"q": "AI that can't break the app", "a": "Every model answer is parsed and range-checked on the server before the app sees it; a malformed reply becomes a clear error, not bad data in your log. The model gets a short profile summary, never your history.", "gain": "Wrong numbers never reach a person's log, and requests stay small and cheap", "cost": "More validation code for every new AI feature"},
      {"q": "One app for beginners and lifters", "a": "Simple and Detailed modes share the same logging screen and data; only the home and navigation change, and switching never touches what you've logged.", "gain": "New users aren't overwhelmed and experienced lifters keep every tool", "cost": "Two home layouts to design and test"},
      {"q": "Confidence to keep shipping", "a": "518 test files cover the app and the server functions: logging edge cases like plates, supersets and swipes, the coach's failure paths, and the health parsers.", "gain": "I can refactor big screens without breaking someone's training log", "cost": "Writing tests alongside every feature takes time"}
    ],
    "proof": [
      "Open the guest app, turn on airplane mode, and search for 'dahi'. Results still appear.",
      "Ask the coach for a plan. Nothing is saved until you approve it.",
      "Try writing to someone's health data from the browser console. The rules refuse it."
    ],
    "numbers": [
      {
        "v": "~1,900",
        "l": "Indian foods, searchable offline"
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
    "next": "A shared challenges view for my friends."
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
        "src": "/work/learnit-workspace.webp",
        "w": 1028,
        "h": 708,
        "alt": "LearnIT practice workspace: the problem, a code editor and passing tests"
      }
    ],
    "hook": "Answers stay locked on the server until you sign in, so nobody can peek at a solution.",
    "line": "A 52-week plan for frontend interviews, with problems that run against real tests in the browser.",
    "built": "Lessons, quizzes, coding problems, spaced re-solves and timed machine-coding rounds in one daily plan.",
    "features": [
      {
        "t": "One calm daily plan",
        "d": "52 weeks on a calendar. Each day already says what to do: a lesson, a quiz and problems, with nothing to choose."
      },
      {
        "t": "Lessons with recall quizzes",
        "d": "Short, interview-grade quizzes after each lesson, so you check what stuck instead of re-reading."
      },
      {
        "t": "Real code, real tests",
        "d": "A CodeMirror editor where your solution runs against real tests in the browser, with helpers for linked lists, trees and fake timers."
      },
      {
        "t": "Re-solves that beat forgetting",
        "d": "Problems come back from a blank file after 3 and 21 days, placed straight into your plan."
      },
      {
        "t": "Machine-coding rounds",
        "d": "Timed UI build tasks with a checklist, the way real frontend rounds run."
      },
      {
        "t": "Hints that teach",
        "d": "Levelled hints that never contain code, so you still write the solution yourself."
      },
      {
        "t": "Progress on every device",
        "d": "Sign in once and your plan, attempts and streak follow you."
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
    "problem": "Prep sites either bury you in problems or teach without context. I wanted one calm daily plan that won't let me read an answer and call it learned.",
    "decisions": [
      {
        "q": "Answers live on the server",
        "a": "Lessons, tests and solutions never ship in the bundle. The browser fetches them from an API that checks a Firebase ID token on every request.",
        "gain": "Signed-out visitors can't read a single answer",
        "cost": "One extra request after sign-in. An ETag means a returning tab gets a 304 instead of downloading about 226 KB again."
      },
      {
        "q": "Learner code runs in a worker",
        "a": "Code runs in a web worker with a time limit, plus helpers for linked lists, trees and fake timers, so debounce and Promise.all are tested on how they behave.",
        "gain": "An infinite loop can't freeze the tab",
        "cost": "Workers can't touch the DOM, so DOM problems become build tasks with a checklist"
      },
      {
        "q": "AI writes drafts, a validator decides",
        "a": "Research agents wrote sourced reports, I turned them into a brief, and writer agents drafted the weeks. Nothing ships unless it passes 874 checks: every solution passes its own tests and every starter fails them.",
        "gain": "52 weeks of content I can trust",
        "cost": "Slower than letting a model write freely"
      },
      {"q": "Hints that teach instead of answer", "a": "Hints come in levels and never include code. A model writes them on demand, but it gets 8 seconds; if it's slow or unavailable, the hand-written hint for that level appears instead.", "gain": "Practice never stalls on a slow model, and nobody gets handed the answer", "cost": "Every problem needs hand-written hints as the fallback"},
      {"q": "Remembering beats re-reading", "a": "Based on spacing research, solved problems return from a blank file after 3 and 21 days, and the scheduler fits them into the daily plan.", "gain": "You prove you can still solve it, not that you recognise it", "cost": "Some days carry a re-solve on top of new work"}
    ],
    "proof": [
      "Signed out, open any lesson URL. You only see the sign-in screen.",
      "Call /api/curriculum without a token. It returns 401."
    ],
    "numbers": [
      {
        "v": "874",
        "l": "automated checks on the content"
      },
      {
        "v": "0",
        "l": "answers shipped to the browser"
      },
      {
        "v": "52",
        "l": "weeks, with re-solves at 3 and 21 days"
      }
    ],
    "next": "Pick the next problem from your weakest pattern, and add a practice list you can browse."
  },
  {
    "slug": "saanjali",
    "name": "Saanjali's Universe",
    "kind": "A 3D birthday gift",
    "hook": "The Moon runs on NASA data. Its phases and earthshine aren't animated; they just happen.",
    "year": "2026",
    "url": "https://saanjalis-lil-world.vercel.app",
    "host": "saanjalis-lil-world.vercel.app",
    "peek": { "url": "https://saanjalis-lil-world.vercel.app/universe", "host": "saanjalis-lil-world.vercel.app/universe" },
    "tone": "#16141c",
    "imgs": [
      {
        "src": "/work/saanjali-universe.webp",
        "w": 1280,
        "h": 800,
        "alt": "Saanjali’s Universe: a 3D solar system with the Sun at the centre"
      }
    ],
    "line": "A solar system I built for a friend's birthday. Every planet opens a room built around something she loves.",
    "built": "You scroll through space, and the planets open into a cinema, a library, a music observatory and a wardrobe. The Moon is built from NASA's Lunar Reconnaissance Orbiter data, Pluto wears New Horizons' colour map, and there's a black hole and a Milky Way you can zoom out to.",
    "features": [
      {
        "t": "A solar system you scroll through",
        "d": "Scrolling flies the camera from planet to planet. Click one and the camera flies in before its room opens."
      },
      {
        "t": "Every planet is a room",
        "d": "A cinema, a library, a sound observatory, a wardrobe, and two silent animated short films you advance by scrolling."
      },
      {
        "t": "A Moon built from NASA data",
        "d": "Colour from NASA's LROC mosaic and relief from the LRO laser altimeter. Lit by the same Sun as Earth, so phases, earthshine and libration simply happen."
      },
      {
        "t": "Zoom out to the galaxy",
        "d": "Past Pluto in its New Horizons colours to a black hole and the Milky Way, with a \"light-years from home\" readout inspired by NASA Eyes."
      },
      {
        "t": "Real things inside",
        "d": "Films from TMDB, books from Google Books, and music from Spotify with lyrics, all chosen for one person."
      },
      {
        "t": "A door for one visitor",
        "d": "A Wordle-style word gate, then a password. The solar system itself is public to explore."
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
    "problem": "It had to feel handmade, run smoothly on a laptop and open for exactly one visitor.",
    "decisions": [
      {
        "q": "The Moon is science, the planets are cinema",
        "a": "The Moon uses NASA's LROC colour mosaic and a relief map from LRO's laser altimeter, with its real size ratio (0.2727), eccentricity (0.0549), orbital tilt (5.145°) and spin-axis tilt (1.54°). It's lit by the same Sun as Earth, so phases, the terminator, earthshine and libration come out of the maths instead of being animated. The planets keep their true order but compressed distances, because at real scale Neptune would never move.",
        "gain": "Accurate where it matters, and still beautiful to fly through",
        "cost": "Two rules in one scene, so the code documents which is which"
      },
      {
        "q": "Private, but playful",
        "a": "A Wordle-style word gate, then a password door. One controller decides who gets in, so every new room is protected by default.",
        "gain": "Adding a planet needs no extra gate code",
        "cost": "More design up front"
      },
      {
        "q": "Scroll is the camera",
        "a": "Scrolling moves the camera between planets, and clicking one starts a flight before its page opens.",
        "gain": "The visitor sets the pace",
        "cost": "3D driven by scroll needs a careful frame budget"
      },
      {"q": "A Moon that looks real up close", "a": "I computed the relief normals at the source's full resolution and only then averaged them down, so the surface keeps its real slopes instead of turning into a smooth billiard ball.", "gain": "Craters and terrain hold up when the camera gets close", "cost": "Heavier preprocessing of the textures"},
      {"q": "Testing what unit tests can't see", "a": "Headless probe scripts fly the camera through a shot list and grade Earth's and Mars's terrain, so a visual regression shows up before anyone opens the site.", "gain": "3D changes ship with evidence, not just a glance", "cost": "Shot lists to maintain as scenes change"}
    ],
    "proof": [
      "The gate is private on purpose. I'm happy to walk you through it on a call.",
      "Open the public universe and scroll: you fly from planet to planet. Hover one to see it come alive, and find the Moon."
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
        "l": "visitor, on purpose"
      }
    ],
    "next": "It's a finished gift. What I learned about scroll and 3D goes into my next experiment."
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

/** Where each skill was used: [place, what]. Shown when someone taps a skill. */
export const uses: Record<string, [string, string][]> = {
  "JavaScript": [
    [
      "LearnIT",
      "A test runner and helpers for linked lists, trees and fake timers"
    ],
    [
      "So City",
      "The whole React codebase for 2.5 years"
    ]
  ],
  "TypeScript": [
    [
      "Sigma World",
      "Wallet, KYC and lottery flows on types generated from OpenAPI"
    ],
    [
      "LearnIT",
      "The whole app, strict mode"
    ]
  ],
  "HTML": [
    [
      "Webcubator",
      "Structured data that lifted mtap's SEO score above 90"
    ]
  ],
  "CSS": [
    [
      "Sigma World",
      "Theme variables that re-skin one codebase for each brand"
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
      "So City",
      "Sole owner of the React codebase"
    ],
    [
      "PetuFit",
      "React 19 PWA"
    ]
  ],
  "Next.js": [
    [
      "Sigma World",
      "Next.js 16 multi-brand app"
    ],
    [
      "Suzuki Digital",
      "CMS-driven pages for car sites"
    ],
    [
      "Webcubator",
      "A recruitment platform from scratch"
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
      "Progress store synced to Firestore"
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
      "Brand-safe styles that never leak between operators"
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
      "Live chat with typing indicators and auto-reconnect"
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
      "Suzuki Digital",
      "CMS APIs for models, popups and scheduling"
    ],
    [
      "Sigma World",
      "Wallet and lottery APIs"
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
      "Auth for 3 user types"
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
      "ID tokens verified on every content request"
    ],
    [
      "PetuFit",
      "Google and email sign-in"
    ]
  ],
  "Role-based access": [
    [
      "Webcubator",
      "Protected routes and a dashboard per role"
    ]
  ],
  "Playwright": [
    [
      "Sigma World",
      "End-to-end tests on every pull request"
    ]
  ],
  "Vitest": [
    [
      "Sigma World",
      "Unit tests in CI"
    ],
    [
      "LearnIT",
      "874 checks on the curriculum"
    ]
  ],
  "Jest": [
    [
      "Webcubator",
      "Component and utility tests"
    ]
  ],
  "React Testing Library": [
    [
      "Sigma World",
      "Component tests that act like a user"
    ]
  ],
  "Visual regression": [
    [
      "Sigma World",
      "Catches a brand's layout breaking before merge"
    ]
  ],
  "Core Web Vitals": [
    [
      "So City",
      "Improved FCP and LCP with an SSR rebuild"
    ]
  ],
  "Lighthouse": [
    [
      "Webcubator",
      "mtap to 90+ in all four categories"
    ]
  ],
  "SSR": [
    [
      "So City",
      "Rebuilt the main site with server rendering"
    ],
    [
      "Webcubator",
      "Server-rendered dashboards per role"
    ]
  ],
  "Code splitting": [
    [
      "Suzuki Digital",
      "Smaller bundles on media-heavy pages"
    ],
    [
      "PetuFit",
      "Pose detection loads only when opened"
    ]
  ],
  "Lazy loading": [
    [
      "Suzuki Digital",
      "Faster media-heavy pages"
    ],
    [
      "Webcubator",
      "Part of mtap's 90+ Lighthouse score"
    ]
  ],
  "Web Workers": [
    [
      "LearnIT",
      "Runs learner code with a time limit"
    ],
    [
      "PetuFit",
      "Offline search over ~1,900 foods"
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
      "90+ Lighthouse accessibility on mtap"
    ],
    [
      "LearnIT",
      "Keyboard-first practice workspace"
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
      "Scoped tasks with a written brief, reviewed diff by diff"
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
      "A written brief that set rules, quality bars and scope for every agent"
    ]
  ],
  "Research agents": [
    [
      "LearnIT",
      "Parallel agents read primary sources on how big-tech interviews work"
    ]
  ],
  "Gemini API": [
    [
      "PetuFit",
      "An AI coach that proposes plans, with daily limits"
    ],
    [
      "LearnIT",
      "Hints with a fallback model and a timeout"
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
      "Set up the team's branching workflow"
    ]
  ],
  "GitHub Actions": [
    [
      "Sigma World",
      "Playwright and Vitest on every pull request"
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
      "Hosting on the free tier"
    ]
  ],
  "Firebase": [
    [
      "PetuFit",
      "Security rules so only the server writes health data, plus Functions that sync watches every 3 hours"
    ],
    [
      "LearnIT",
      "Auth and Firestore"
    ]
  ],
  "AWS S3": [
    [
      "Suzuki Digital",
      "Media storage for the CMS"
    ]
  ]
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
export const aiStat: Stat = {
  "v": "52 weeks",
  "l": "of curriculum drafted by agents, every exercise proven by tests before it went live"
};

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
