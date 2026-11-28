export const profile = {
  name: "Dmitry Antonov",
  shortName: "DA",
  title: "Senior Frontend / Product Engineer",
  headline:
    "Vue · React · TypeScript · NestJS · Real-Time Apps · iGaming",
  workMode: "Remote",
  years: "6+",
  email: "quadret412@gmail.com",
  linkedin: "https://www.linkedin.com/in/dmitry-antonov-web-developer",
  github: "https://github.com/quadret412",
  telegram: "https://t.me/quadret412",
  telegramHandle: "@quadret412",
  photo: {
    src: "/dmitry.jpg",
    alt: "Dmitry Antonov, photographed in profile against coastal cliffs",
  },
  offer:
    "I own Vue 3 + TypeScript frontends for real-time, multi-brand products - architecture, design system, and the metrics after ship.",
  lookingFor: "Open to Senior Frontend and UI Platform roles.",
  about: [
    "I ship Vue, React, and TypeScript products end to end: spec, architecture, UI, tests, then the numbers. At Looptain that was one codebase for three live brands, a token-driven design system, and real-time gameplay plus wallet sync over WebSockets. I am now building Noxaren, a social casino platform: React player app, operator console, and the NestJS API behind them.",
    "The work I care about is usually invisible in a GitHub sample. Animation pipelines that hold 60/30 FPS. A JavaScript bundle cut by about 30%. Lighthouse load from ~2.0s to ~1.5s. PostHog owned on the frontend - flags, experiments, offer timing - not bolted on after launch.",
    "I use AI as leverage for research, scaffolding, refactoring, and first drafts, and I set up team AI workflows: Cursor rules, AGENTS.md, agent skills, and review hooks. Architecture and code review stay with me. I do not ship generated slop. If it goes out, I can defend every line.",
    "At Looptain I worked with product, design, backend, QA, and data in a six-engineer team. Across previous teams I have hands-on people management experience: hiring, 1:1s with developers, and leading engineers day to day. Native Russian. English for speech, writing, and technical docs. Remote.",
  ],
  experience: [
    {
      company: "Noxaren",
      role: "Senior Frontend Engineer",
      start: "Aug 2026",
      end: "Present",
      duration: "2 mo",
      place: "Independent · Remote",
      summary:
        "Built a full-stack social casino platform (React, NestJS, Socket.IO, monorepo, CI/CD with RTP checks). I owned architecture, task breakdown and code review; AI coding agents handled implementation under that review. Virtual NOX only, no deposits or withdrawals.",
      bullets: [
        "Built the React + TypeScript player app with four game modes (Crash, Plinko, Chicken, Tower), each with its own real-time rendering loop held at 60 FPS.",
        "Real-time game and wallet state over Socket.IO with server-authoritative results; the client animates to the settled outcome (multiplier curve, physics landing, multiplayer cash-outs).",
        "Theme tokens and brand assets so one frontend reskins without forking the game UI.",
        "Shipped the operator console (React, MUI): users, risk alerts, bans, balance adjustments, per-game RTP, VIP, and retention on the same API.",
        "pnpm workspaces + Turborepo monorepo: apps/api (NestJS) and apps/web (React + Vite) on shared internal packages (@repo/contracts, game-math, game-sim, provably-fair).",
        "GitHub Actions CI/CD: lint, typecheck, and tests; Monte Carlo RTP verification over 1M samples; Prisma migrations checked on a fresh database; Docker image builds; automated SSH deploy to a Docker Compose VPS with a health check.",
        "AI-assisted team workflow in the repo: AGENTS.md, 15 Cursor rules (platform core, API boundaries, game packages, new-game process, pre-commit review, memory leaks, performance), 30 skills, 4 custom subagents, and a preToolUse hook that guards agent edits. Shipped a \"Verify with AI\" provably-fair feature that builds an audit prompt from round data.",
      ],
      tech: [
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind",
        "TanStack Query",
        "Socket.IO",
        "MUI",
        "NestJS",
      ],
    },
    {
      company: "Looptain.Limited",
      role: "Senior Frontend Developer",
      start: "May 2024",
      end: "Oct 2026",
      duration: "2 yr 5 mo",
      place: "Remote",
      summary:
        "Owned the Vue 3 + TypeScript frontend for a real-time web platform: architecture, design system, gameplay UI, wallet, and product analytics. Spec → ship → metrics with product, design, backend, QA, and data.",
      bullets: [
        "Built and maintained core real-time surfaces (real-time case opening, roulette, case battles, miner) over WebSockets, with game and wallet state synced with the backend for several hundred concurrent users.",
        "Owned the V2 UI platform: 50+ reusable components, Storybook, Figma design tokens; one codebase serving 3 production brands.",
        "Cut JS bundle ~30% (Vite analyzer: code splitting, deps, build config) and Lighthouse load ~2.0s → ~1.5s (lazy routes, asset delivery, render strategy).",
        "Engineered animation pipelines that hold 60/30 FPS on case-opening and gameplay UI, including Spine animations at 60 FPS on mobile (render + DOM budgets).",
        "Designed wallet and transaction UI synced with backend over REST and WebSockets.",
        "Owned frontend PostHog: SDK, identify, feature flags, experiments, session replay, surveys; offer-modal targeting with backend and product.",
        "Code review and architecture guidance in a 6-engineer team; Vitest/Jest and Playwright on gameplay and money paths.",
        "Set up AI-assisted workflows for the team, committed to the repo: AGENTS.md, CLAUDE.md, .cursorrules, and 11 Cursor rules (commit format, pre-commit code review, memory-leak review, test-coverage gate, multi-brand workflow, UI rules), plus pinned GSAP agent skills.",
      ],
      tech: [
        "Vue 3",
        "TypeScript",
        "Pinia",
        "Vite",
        "Tailwind",
        "WebSockets",
        "Storybook",
        "PostHog",
        "Playwright",
      ],
    },
    {
      company: "Self-employed",
      role: "Freelance Frontend Developer / Independent Projects",
      start: "Aug 2022",
      end: "Apr 2024",
      duration: "1 yr 9 mo",
      place: "Remote",
      summary:
        "Freelance frontend work and own projects between full-time roles.",
      bullets: [
        "Freelance Vue, Nuxt, and React work for small clients: feature development, refactors, and performance fixes.",
        "Built a multilingual Nuxt SSR blog from scratch with its own publishing admin, Tailwind UI, and SEO setup (under NDA).",
        "Own projects to deepen fullstack skills: Node.js / NestJS APIs and real-time features with Socket.IO.",
      ],
      tech: ["Vue 3", "Nuxt.js", "SSR", "React", "Tailwind", "Node.js", "NestJS"],
    },
    {
      company: "Insider",
      role: "Middle+ Frontend Developer",
      start: "Sep 2021",
      end: "Jul 2022",
      duration: "11 mo",
      place: "Türkiye · Remote",
      summary:
        "Customer-engagement and marketing automation platform used by global enterprise clients.",
      bullets: [
        "Shipped complex Vue.js and vanilla JavaScript UI integrated with PHP and Go APIs.",
        "Designed and published internal NPM packages reused across multiple frontend projects.",
        "Contributed to frontend architecture and component standards with backend and product.",
      ],
      tech: ["Vue.js", "JavaScript", "NPM", "REST", "PHP", "Go"],
    },
    {
      company: "Unicode",
      role: "Middle Frontend Developer",
      start: "Dec 2020",
      end: "Dec 2021",
      duration: "1 yr 1 mo · overlap: project handover",
      place: "Moscow · Remote",
      summary:
        "Visual website constructor - a Tilda-style site builder for user-generated pages.",
      bullets: [
        "Built and maintained the Vue.js editor and site-rendering UI: layout, blocks, preview, and publish.",
        "Integrated frontend with Python APIs for save/load, assets, and publish.",
        "Improved desktop and mobile performance of the constructor and the generated sites.",
        "Automated tests with Jest on critical editor and publish paths.",
        "Mentored junior developers and reviewed PRs with design and backend.",
      ],
      tech: ["Vue.js", "JavaScript", "Jest", "REST", "Python"],
    },
    {
      company: "SEDEMO Trading and Investments",
      role: "Frontend Developer",
      start: "Dec 2019",
      end: "Jan 2021",
      duration: "1 yr 2 mo",
      place: "Poland",
      summary:
        "Real-time gaming / case-opening platform - the same product class as the later roles.",
      bullets: [
        "Built responsive Vue.js and Nuxt.js UI for case-opening flows and related game surfaces.",
        "Integrated frontend with PHP APIs for catalog, open/result, and user state.",
        "Improved performance and layout across desktop and mobile in production.",
      ],
      tech: ["Vue.js", "Nuxt.js", "JavaScript", "SCSS", "REST", "PHP"],
    },
  ],
  projects: [
    {
      name: "Noxaren",
      context: "Independent · Aug 2026–present",
      oneLiner:
        "Social casino platform: React player app, operator console, and a NestJS API. Virtual NOX only, no deposits or withdrawals.",
      outcome:
        "Four game modes with real-time rendering at 60 FPS, animated to server-authoritative results over Socket.IO; theme tokens for reskins. Admin covers users, risk, bans, RTP, VIP, and retention.",
      stack: ["React 19", "TypeScript", "Vite", "Tailwind", "Socket.IO", "MUI"],
    },
    {
      name: "Ugu",
      context: "Independent · own product",
      oneLiner:
        "Bedtime-tales Telegram bot and React PWA with a web cabinet.",
      outcome:
        "ElevenLabs TTS (eleven_v3) in production; OpenAI GPT-4o tale generation and Whisper STT integrated in code. Docker Compose on a Hetzner VPS behind Caddy (HTTPS), deployed by GitHub Actions.",
      stack: ["FastAPI", "PostgreSQL", "Redis", "React PWA", "ElevenLabs", "OpenAI API", "Docker"],
    },
    {
      name: "Multi-brand real-time platform",
      context: "Looptain · 2024–2026",
      oneLiner:
        "One Vue 3 + TypeScript frontend serving three live brands, with gameplay and wallet state over WebSockets.",
      outcome:
        "Hundreds of concurrent players on case opening, roulette, case battles, and miner surfaces. Low-latency game state and wallet sync.",
      stack: ["Vue 3", "TypeScript", "Pinia", "WebSockets", "Vite"],
    },
    {
      name: "V2 UI platform",
      context: "Looptain · design system",
      oneLiner:
        "Token-driven component library that replaced one-off brand UI with a single production system.",
      outcome:
        "50+ reusable components, Storybook, Figma tokens. One codebase, three production brands, CDN-delivered assets.",
      stack: ["Storybook", "Figma tokens", "Tailwind", "SCSS"],
    },
    {
      name: "Client performance program",
      context: "Looptain · platform",
      oneLiner:
        "Bundle, load, and frame-budget work on interactive gameplay UI - not a marketing landing page.",
      outcome:
        "JS bundle about −30%. Lighthouse load ~2.0s → ~1.5s. Animation pipelines holding 60/30 FPS on case-opening and gameplay screens.",
      stack: ["Vite", "Webpack", "Lighthouse", "GSAP"],
    },
    {
      name: "Visual site constructor",
      context: "Unicode · 2020–2021",
      oneLiner:
        "Editor and renderer for user-generated sites: layout, blocks, preview, publish.",
      outcome:
        "Python API integration for structure and assets. Jest coverage on editor and publish. Mentored juniors on the same codebase.",
      stack: ["Vue.js", "Jest", "Python APIs"],
    },
  ],
  skills: [
    {
      group: "Interface",
      items: [
        "Vue 3",
        "Nuxt.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Pinia",
        "TanStack Query",
        "SSR",
        "i18n",
        "PWA",
        "MUI",
      ],
    },
    {
      group: "Systems",
      items: [
        "Design systems",
        "Storybook",
        "Figma tokens",
        "Tailwind CSS",
        "SCSS",
        "Component architecture",
      ],
    },
    {
      group: "Realtime & data",
      items: ["Node.js", "NestJS", "Socket.IO", "WebSockets", "REST", "PostHog", "Feature flags", "Wallet / payments UI"],
    },
    {
      group: "Quality",
      items: ["Vitest", "Jest", "Playwright", "Vite", "Webpack", "GSAP", "Git", "CI/CD"],
    },
    {
      group: "AI-assisted engineering",
      items: ["Cursor rules", "AGENTS.md / CLAUDE.md", "Agent skills & subagents", "Agent hooks", "ElevenLabs / OpenAI APIs"],
    },
    {
      group: "Delivery & infra",
      items: ["pnpm workspaces", "Turborepo", "GitHub Actions", "Docker / Compose", "Caddy", "Hetzner VPS", "Vercel"],
    },
  ],
} as const;

export const builtAlone = {
  title: "Noxaren, built alone",
  lead: "Three systems, one person. The player, the API, and the admin. A win is settled on the server, and the platform runs without SQL.",
  parts: [
    {
      name: "Player",
      stack: "React 19 · Vite · Socket.IO",
      what: "Separate games in one client, plus account and a virtual NOX wallet. Four of them have their own runtime.",
      how: "Crash and plinko draw their own frames. Chicken and tower are boards driven by transforms. Socket.IO brings the round.",
      why: "The server names the result. The client still has to play it while the player is mid-move.",
    },
    {
      name: "API",
      stack: "NestJS · Postgres · Redis",
      what: "Accounts, billing, the game engine, and provably fair settlement.",
      how: "Prisma on Postgres, Redis for prices and jobs. Games debit and credit through one billing port.",
      why: "The server settles every result. Demo NOX can be swapped for a real wallet without rewriting a game.",
    },
    {
      name: "Admin",
      stack: "React · MUI · NestJS",
      what: "Users, risk alerts, bans, balance adjustments, per-game RTP, VIP, and retention.",
      how: "An operator console on its own NestJS API, reading and writing the same Postgres as the player platform.",
      why: "The day is run from a screen, not from a query. Password, TOTP, and CSRF guard the writes.",
    },
  ],
  modes: [
    {
      name: "Crash",
      href: "https://noxaren.com/crash",
      line: "One camera for the curve, the ship, and every cash-out.",
      detail:
        "The multiplier is a curve that keeps growing. A camera follows it. A 3D ship rides that curve, with flame, spin, and parallax stars and planets behind it. Other players' cash-outs pin to the same camera, so a marker stays on the curve as it moves. On crash the chart freezes and the ship blows. Axis labels, markers, and the rocket have to agree on one frame, including when motion is reduced.",
    },
    {
      name: "Plinko",
      href: "https://noxaren.com/plinko",
      line: "Many balls in the air, one decided bucket each.",
      detail:
        "A drop is a peg path the server already chose. The board draws it in Pixi: a trail, the bounce, then the ball slips behind the bucket rim and the bucket fires. Autoplay keeps several balls in flight. Changing rows or risk rebuilds the pegs and the buckets. A narrow screen takes a lighter draw path. The motion has to look physical and still finish in that bucket.",
    },
    {
      name: "Chicken",
      href: "https://noxaren.com/chicken",
      line: "A hop, a scrolling road, and traffic that has not arrived yet.",
      detail:
        "Each step is a short hop with a ghost trail. The road scrolls so the chicken stays in the middle of five visible lanes and never slides off either end. Cars run in lanes ahead, so the next lane is not shown as safe before the player commits. Cash out, or take the hit. The hop, the camera, and the traffic have to land on the same lane.",
    },
    {
      name: "Tower",
      href: "https://noxaren.com/tower",
      line: "One live floor, then the whole tower climbs.",
      detail:
        "Only the next floor accepts a pick. A press settles into safe or trap. A safe door clears the floor and the board climbs by one measured row, so a resize does not leave the climb short. A trap blows that door and reveals the rest of the floor. Glow steps up as you climb. The pick, the reveal, and the climb offset have to move together.",
    },
  ],
} as const;

export const metrics = {
  lighthouseLoadSec: { before: 2.0, after: 1.5 },
  bundleCutPercent: 30,
  fps: {
    desktop: 60,
    mobile: 30,
    beforeDesktop: 50,
    beforeMobile: 15,
    beforeSamples: [47, 22, 50, 16, 38, 15, 44, 19, 31, 17],
    afterDesktopSamples: [60, 59, 60, 60, 58, 60, 60, 59, 60, 60],
    afterMobileSamples: [30, 29, 30, 30, 28, 30, 30, 29, 30, 30],
  },
  brands: 3,
  components: 50,
  componentGrowth: [
    { label: "May ’24", count: 6 },
    { label: "Aug ’24", count: 12 },
    { label: "Nov ’24", count: 20 },
    { label: "Feb ’25", count: 29 },
    { label: "May ’25", count: 39 },
    { label: "Now", count: 50 },
  ],
} as const;

export const nav = [
  { href: "#about", label: "About" },
  { href: "#metrics", label: "Metrics" },
  { href: "#craft", label: "Craft" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
] as const;
