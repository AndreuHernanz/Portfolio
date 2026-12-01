export const profile = {
  name: "Andreu Hernanz",
  roles: ["Full Stack Developer", "Game Developer"],
  tagline: "Full Stack Developer & Game Developer",
  location: "Sant Cugat, Barcelona",
  email: "andreu.hernanz@gmail.com",
  phone: "+34 634 434 111",
  summary:
    "Passionate full-stack developer with a strong foundation in front-end and back-end development, UI/UX design, and scalable application architecture. With a background in game development, I bring an eye for interactive, immersive experiences to the web. Quick learner, creative problem solver, and team player committed to delivering high-quality projects on time.",
  links: {
    github: "https://github.com/AndreuHernanz",
    linkedin:
      "https://www.linkedin.com/in/andreu-hernanz-ib%C3%A1%C3%B1ez-85a492247",
    portfolio: "https://andreuhernanz.myportfolio.com",
  },
  availability: "Immediately",
  transport: "Driving license + own vehicle",
};

export const languages = [
  { name: "Catalan", level: "Native" },
  { name: "Spanish", level: "Native" },
  { name: "English", level: "Professional" },
];

export const skills = [
  {
    category: "Programming",
    items: ["C / C++", "C#", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Web & Mobile (MERN)",
    items: ["React", "React Native", "Node.js", "Express", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Game Development",
    items: ["Unity", "Unreal Engine", "VR (Auto Hand)", "HP Reverb G2 Omnicept"],
  },
  {
    category: "Design & 3D",
    items: ["Photoshop", "Illustrator", "Premiere", "3DS Max", "Blender"],
  },
  {
    category: "Workflow",
    items: ["Git (collaborative)", "UI/UX", "Responsive design"],
  },
];

export const experience = [
  {
    role: "Fullstack Developer Internship",
    company: "Barcelona Code School (BCS)",
    period: "May 2025 – Present",
    points: ["Fixing and developing Web and App projects with React and React Native."],
  },
  {
    role: "Unreal Developer",
    company: "Interactive Installation",
    period: "Oct 2024 – Present",
    points: [
      "A real-life room where two people move among surrounding screens, interacting with the environment as they explore.",
      "Developed the technical aspects of the project using Unreal Engine.",
    ],
  },
  {
    role: "Interactive Mapping Developer",
    company: "OnionLab / CacaoCinema",
    period: "Nov 2022 – Jan 2023",
    points: [
      "Developed an interactive Christmas projection on the facade of the Barcelona City Hall.",
      "Implemented user request-based item spawns and set up Unreal Engine scenes.",
    ],
  },
  {
    role: "VR Developer",
    company: "HP Reverb G2 Omnicept",
    period: "Jul 2022",
    points: [
      "Developed a VR project using Unity to showcase headset capabilities including eye tracking, mouth reading, and biometric sensors.",
    ],
  },
  {
    role: "UI/UX Developer",
    company: "Ludens Proj (Casio Spain Collaboration)",
    period: "Sep 2020 – Aug 2021",
    points: [
      "Developed a serious game for the Casio fx-CG50 calculator, helping high school students learn mathematical concepts through interactive puzzles.",
      "Built mobile and tablet versions using Unity.",
    ],
  },
];

export const education = [
  {
    title: "Full Stack Developer Bootcamp",
    school: "Barcelona Code School",
    period: "Jan 2025 – Mar 2025",
    detail: "Intensive full-stack training — MERN stack: MongoDB, Express, React, Node.",
  },
  {
    title: "Degree in Game Development & Interactive Digital Content",
    school: "ENTI, University of Barcelona",
    period: "2018 – 2024",
    detail: "Undergraduate degree focused on games, interactive media and real-time graphics.",
  },
];

/* The landing page filters projects by discipline with a radio group. Each
   project declares which one it belongs to; the labels live in `disciplines`
   so the filter UI stays driven by data. */
export type Discipline = "fullstack" | "game";

export const disciplines: { id: Discipline; label: string }[] = [
  { id: "fullstack", label: "Fullstack dev" },
  { id: "game", label: "Game dev" },
];

/* ---------------------------------------------------------------------------
   Projects
   Each project is a case study. Screenshots live in
   public/media/projects/<slug>/ next to a manifest.json (file, kind, size,
   caption). `gallery` picks which manifest files go in each section by
   matching their path against `match` (a regular expression).
--------------------------------------------------------------------------- */

export type GallerySection = {
  title: string;
  description?: string;
  /** Regular expression tested against the manifest `file` path. */
  match: string;
};

export type Project = {
  slug: string;
  name: string;
  /** One line shown under the name. */
  tagline: string;
  /** Two or three sentences for the project card. */
  summary: string;
  discipline: Discipline;
  /** Hue (0–360) of the project's accent color. */
  hue: number;
  /** Saturation (0–100) of the accent color. Defaults to a vivid 92. */
  saturation?: number;
  /** Lightness (0–100) of the accent color. Defaults to 66. */
  lightness?: number;
  featured?: boolean;
  role?: string;
  company?: string;
  period?: string;
  /** Public URL, if the project is live and public. */
  live?: string;
  /** Extra links (other domains, itch.io pages…). */
  links?: { label: string; url: string }[];
  /** Note shown when the product is internal / behind a login. */
  access?: string;
  stack: string[];
  /** Manifest file used as card / hero image. Defaults to the first image. */
  cover?: string;
  stats?: { value: string; label: string }[];
  /** Case-study prose. */
  problem?: string;
  solution?: string[];
  features?: { title: string; items: string[] }[];
  highlights?: { title: string; body: string }[];
  /** For team projects: what I personally built. */
  contribution?: string[];
  gallery?: GallerySection[];
};

export const projects: Project[] = [
  {
    slug: "ugc-hub",
    name: "UGC Hub",
    tagline: "The marketplace where brands hire UGC creators — in production, used every day.",
    summary:
      "House of Stories' platform connecting brands with user-generated-content creators. Briefs, matching, shipping, versioned deliverables, chat and moderation in one product, built to replace DMs and spreadsheets.",
    discipline: "fullstack",
    hue: 318,
    featured: true,
    role: "Lead full-stack developer (≈80% of 360 commits)",
    company: "House of Stories · House Group",
    period: "Dec 2025 – Present",
    live: "https://ugc.houseofstories.media",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma 7",
      "Firebase Auth",
      "Cloudflare R2",
      "Resend",
      "ffmpeg worker",
      "Railway",
      "Tailwind CSS 4",
      "Leaflet",
      "Tiptap",
      "MDX",
    ],
    cover: "images/41-company-creators.webp",
    stats: [
      { value: "3", label: "user roles: creator, brand, admin" },
      { value: "67", label: "pages" },
      { value: "27", label: "API routes + 24 server-action modules" },
      { value: "21", label: "data models · 38 migrations" },
      { value: "18", label: "tracked transactional emails" },
      { value: "360", label: "commits in 11 months" },
    ],
    problem:
      "House of Stories, the content agency of House Group, produces short-form videos for brands with a network of UGC creators. Finding creators, sending briefs, shipping products, collecting video versions and getting approvals all happened through Instagram DMs, email threads and spreadsheets. It didn't scale, and nobody had a clear picture of who was working on what.",
    solution: [
      "I built a two-sided marketplace that covers the whole collaboration lifecycle. Brands publish a campaign (budget or barter, content type, platforms, aspect ratio, script and creator targeting). Creators apply with an optional script proposal, or brands invite them directly from a ranked search.",
      "Accepting a creator automatically opens an order with a price snapshot and a state machine — awaiting shipment → shipped → received → in creation → in review → changes requested → approved → paid → completed — with versioned deliverables, feedback and a chat on every order.",
      "The admin side is the operations room: moderation, a video-processing queue, email delivery tracking, support inbox, feature flags and an audit log of every change. The platform is live with an active community of creators and brands, and it is the agency's main tool for UGC production.",
    ],
    features: [
      {
        title: "For creators",
        items: [
          "Profile with video portfolio, languages, content tags and quality badge",
          "Campaign discovery and one-click applications with script proposals",
          "Order timeline: confirm shipment, start creation, upload versions",
          "Unified inbox for brand chats, order chats and support",
        ],
      },
      {
        title: "For brands & agencies",
        items: [
          "Multi-brand companies (agency, brand or holding)",
          "Campaign builder with targeting by gender, age, language, tags and city",
          "Creator search ranked by an Elo-style score, with grid and map views and radius filtering",
          "Candidate review, invitations, favourites and deliverable approval",
        ],
      },
      {
        title: "For the House of Stories team",
        items: [
          "Approve, reject, suspend or shadow-ban users; grant badges and Elo boosts",
          "Portfolio moderation and a live transcode queue",
          "Email log with delivery, open, click and bounce events",
          "Feature flags, DB backup to Excel and a full audit log",
        ],
      },
    ],
    highlights: [
      {
        title: "Background video worker",
        body: "A separate Railway service uses Postgres as a job queue (atomic PENDING → PROCESSING claims, safe with several instances). It re-encodes portfolio videos to H.264 with faststart, streams ffmpeg progress to the admin every few seconds, keeps the original until the result is verified and can revert a bad transcode.",
      },
      {
        title: "Creator ranking",
        body: "An Elo-style score built from profile completeness, legal data, portfolio videos, the quality badge and recent activity, plus a persistent admin boost. Brands see the most reliable creators first.",
      },
      {
        title: "Moderation as a state machine",
        body: "A creator's approval status is derived from the scan status of their videos, with pure logic shared by the app and a backfill script. Admin-only states (suspended, ghost) are never overwritten automatically.",
      },
      {
        title: "Email you can trust",
        body: "Every transactional email is logged; a Resend webhook updates its status by severity, and the admin previews each template with the same builders used to send it. Internal alerts go through the Gmail API.",
      },
      {
        title: "Security",
        body: "Firebase ID tokens are exchanged for 5-day httpOnly session cookies, middleware enforces role-based areas, server actions check the request origin, uploads use presigned URLs and sign-up emails are validated against DNS MX records.",
      },
      {
        title: "SEO & growth",
        body: "JSON-LD, dynamic Open Graph images, a sitemap that includes the MDX resource centre, Google Consent Mode with a cookie banner, and signed one-click unsubscribe links.",
      },
    ],
    gallery: [
      { title: "In motion", description: "Recorded from the running app.", match: "video/" },
      { title: "Public site", description: "Landing, resources and onboarding.", match: "images/(0|10)" },
      { title: "Creator experience", description: "Profile, campaigns, orders and chats.", match: "images/(2|3)" },
      { title: "Brand experience", description: "Search creators, run campaigns, review deliverables.", match: "images/4" },
      { title: "Admin & operations", description: "Moderation, video pipeline, email tracking and audit.", match: "images/(6|7)" },
      { title: "Mobile", description: "Every area is fully responsive.", match: "images/m" },
    ],
  },
  {
    slug: "intelligence-platform",
    name: "Intelligence Platform",
    tagline: "House Group's paid-media operations platform, from media plan to invoice.",
    summary:
      "Internal platform (formerly BeApolo App) that runs the agency's whole paid-media lifecycle: briefings, pricing, campaigns on 10 ad platforms, daily metrics, pacing, purchase orders and invoicing — plus an MCP server so Claude can query it.",
    discipline: "fullstack",
    hue: 44,
    role: "Full-stack developer in a three-person team",
    company: "House Group",
    period: "Oct 2025 – Present",
    access: "Internal tool — screenshots use local demo data.",
    cover: "images/11-wip-line-charts.webp",
    stack: [
      "React 18",
      "MUI 6",
      "Redux Toolkit + Saga",
      "Node.js 22",
      "Express + tsoa",
      "PostgreSQL",
      "Prisma 7",
      "Firebase Auth",
      "Google Cloud Run",
      "Pub/Sub",
      "recharts",
      "i18next",
      "MCP",
    ],
    stats: [
      { value: "10", label: "ad platforms integrated" },
      { value: "326", label: "REST operations (OpenAPI)" },
      { value: "98", label: "data models" },
      { value: "8", label: "roles, incl. client portal" },
    ],
    problem:
      "Running paid media for dozens of clients meant jumping between DV360, Google Ads, Meta and other consoles, spreadsheets for plans and margins, and a separate invoicing tool. Pacing problems were spotted late and there was no single source of truth.",
    solution: [
      "The platform models the agency's real process: commercial proposal → purchase order → briefing with lines → pricing → campaign production → automatic daily metrics → pacing and alerts → invoicing in Holded. Changes go through versioned amendments.",
      "An event-driven pipeline (Cloud Scheduler → dispatcher → Pub/Sub → processor) normalises metrics from every platform into one model with daily margins. Types flow end to end: tsoa generates the OpenAPI spec and the frontend generates its types from it.",
    ],
    contribution: [
      "Redesigned the WIP pacing dashboard: drag-to-reorder columns, KPI bars, cumulative line charts with goal line, forecast and optimisation markers",
      "Client portal: campaign and sub-campaign pages with daily series, styled for clients",
      "Admin 'view as user' mode — strictly read-only, enforced server-side, with a red frame in the UI",
      "EXTERNAL role for freelancers (per-briefing access, no fees or margins) and time tracking with a stopwatch",
      "Briefing version tabs, editable finalised briefings and one-click campaign creation",
      "Commercial proposals published as web pages (HTML in R2, optional password) and a proposals board",
      "WIP pacing alert emails, login history, password-reset links and Open Graph link previews",
      "New login design and the Intelligence Platform rebrand",
    ],
    gallery: [
      { title: "WIP pacing dashboard", description: "The page I redesigned: pacing table, cumulative charts with goal and forecast, optimisation markers.", match: "images/1[0-2]-" },
      { title: "Client portal & view-as", description: "What clients see, and the read-only red frame admins use to see it as them.", match: "images/0[2-6]-" },
      { title: "Briefings & versions", match: "images/0[7-9]-" },
      { title: "Campaigns, commercial & finance", description: "Control board, proposals board, cost analysis, purchase orders and invoices.", match: "images/(1[3-9]|2[0-4])-" },
      { title: "Directory & admin", match: "images/2[5-9]-" },
      { title: "External collaborators & time tracking", match: "images/3[0-3]-" },
      { title: "Architecture, data model & MCP", description: "Event-driven metrics pipeline, the data model page and the OAuth screen that connects Claude.", match: "images/(3[45]|40)-" },
      { title: "Dark mode", match: "images/3[6-9]-" },
      { title: "Brand", match: "images/(01|41)-" },
    ],
  },
  {
    slug: "design-platform",
    name: "Design Platform",
    tagline: "Every design request, from brief to delivery, with realistic dates.",
    summary:
      "House Group's internal tool for the creative team: a live kanban of design tickets, a freelancer pool with offers, multi-level reviews with guest annotations and a capacity model that predicts real delivery dates.",
    discipline: "fullstack",
    hue: 262,
    saturation: 28,
    role: "Lead developer (71 of 82 commits)",
    company: "House Group",
    period: "Mar 2026 – Present",
    access: "Internal tool — screenshots use local demo data.",
    cover: "images/02-kanban-board.webp",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma 7",
      "Auth.js v5",
      "Tailwind CSS 4",
      "shadcn / Base UI",
      "Tiptap",
      "React Email + Resend",
      "Cloudflare R2",
      "Microsoft Graph",
      "Docker",
      "Railway",
    ],
    stats: [
      { value: "8", label: "workflow stages with server-enforced rules" },
      { value: "33", label: "data models" },
      { value: "93", label: "server actions" },
      { value: "≈30k", label: "lines of TypeScript" },
    ],
    problem:
      "Design requests arrived through Teams, Trello and email. There were no priorities, no hour estimates, no realistic delivery dates and no history of change rounds — so the team was always firefighting.",
    solution: [
      "Accounts open a request from the rate card; art direction plans it, assigns it in-house or outsources it to the freelancer pool, and the ticket moves through an 8-column board — backlog, queued, in progress, development (rich media), internal review, account validation, changes requested, closed.",
      "Every move is validated by pure workflow functions shared by the server and the UI, every change is stored in an audit log, and the metrics page is computed from that history.",
    ],
    highlights: [
      {
        title: "Live board without websockets",
        body: "Postgres triggers stamp a change time on tickets; the board polls a cursor based on the database clock, with a small overlap for late commits, and merges changes in place while keeping each column's manual order.",
      },
      {
        title: "Capacity model",
        body: "Free hours per person account for weekends, holidays, absences, meetings and what's left of today. Each queue is poured into those hours to compute a realistic delivery date; when the team can't make it, the ticket is flagged for outsourcing.",
      },
      {
        title: "Calendar sync",
        body: "An hourly job reads Teams/Outlook calendars through Microsoft Graph and turns out-of-office events and meetings into absences and blocked hours.",
      },
      {
        title: "Guest reviews with annotations",
        body: "Reviewers without an account get a magic link and can draw freehand notes on deliveries, stored as normalised vector strokes.",
      },
      {
        title: "Excel in, Excel out",
        body: "Budgets in .xlsx are turned into request pieces by matching unit prices against the rate card; the rate card itself round-trips through Excel.",
      },
    ],
    gallery: [
      { title: "In motion", description: "Drag-and-drop with live rule hints, the ticket modal and guest annotations.", match: "video/" },
      { title: "Board & tickets", description: "Eight workflow columns, ticket details, change rounds and the request form.", match: "images/(0[1-9]|1[0-6])" },
      { title: "Freelancers & reviews", description: "Job pool, proposals, review chains and the guest annotation portal.", match: "images/(1[7-9]|2[0-3])-" },
      { title: "Planning & insights", description: "Capacity planner, team load and metrics computed from history.", match: "images/2[4-8]-" },
      { title: "Admin & feedback", match: "images/(29|3[0-9])-" },
      { title: "Mobile guest review", description: "Clients review from their phone through a magic link.", match: "images/m" },
    ],
  },
  {
    slug: "housegroup-web",
    name: "housegroup.media",
    tagline: "Corporate site of House Group, with a shared lead pipeline for six websites.",
    summary:
      "Multilingual corporate site for an independent media and advertising group: scroll-driven storytelling, product mock-ups, a B Corp impact report viewer, insights and press — and the API that routes every lead from the group's websites into a self-hosted CRM.",
    discipline: "fullstack",
    hue: 4,
    role: "Lead developer (172 of 197 commits)",
    company: "House Group",
    period: "Oct 2025 – Present",
    live: "https://housegroup.media",
    cover: "images/03-houses-scroll-04.webp",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "GSAP ScrollTrigger",
      "Framer Motion",
      "recharts",
      "Cloudflare Pages",
      "Cloudflare Workers + KV",
      "Twenty CRM",
      "Turnstile",
    ],
    stats: [
      { value: "3", label: "languages (ES / EN / CA)" },
      { value: "6", label: "websites feeding one lead API" },
      { value: "197", label: "commits" },
    ],
    problem:
      "The group needed a site that explained four specialised agencies as one ecosystem — and its six websites sent leads to HubSpot forms with no fallback when something failed.",
    solution: [
      "A scroll-driven home where the four House logos assemble into the group's mark, a black circle grows to fill the screen and each scroll step reveals one agency. Plus methodology, a technology demo chart, figures, clients, impact, insights with View Transitions, press, FAQ and a talk form.",
      "I moved every form in the group to a self-hosted Twenty CRM through one API route that checks origin and Turnstile, validates, and falls back to a Cloudflare KV queue — retried every 10 minutes by a cron worker — with an alert if the CRM is down.",
    ],
    highlights: [
      {
        title: "Encrypted client pages",
        body: "Client benchmarks are encrypted at build time (AES-256-GCM + PBKDF2) and decrypted in the browser; commercial proposals are served from R2 with an optional password.",
      },
      {
        title: "Search & AI visibility",
        body: "hreflang, structured metadata, an llms.txt file and an 'Ask AI' strip that opens ChatGPT, Gemini or Claude with a prefilled prompt — following a full SEO/GEO audit across five repositories.",
      },
    ],
    gallery: [
      { title: "The four Houses, in motion", description: "Pinned scroll animation: the logos assemble, a circle fills the screen and each House takes over.", match: "video/" },
      { title: "Home", match: "images/(0[0-9]|1[0-2])-" },
      { title: "Impact, insights, press & FAQ", match: "images/(1[3-9]|2[0-5])-" },
      { title: "Ownat dashboard", description: "Demo analytics dashboard (mock data): social, reputation, SEO and press.", match: "images/2[6-9]-" },
      { title: "Mobile", match: "images/m" },
    ],
  },
  {
    slug: "the-houses",
    name: "The Houses",
    tagline: "Four agency sites — Media, Digital, Stories and AI — on one shared template.",
    summary:
      "The websites of House Group's four agencies, built from one Next.js template with a pinned horizontal hero, custom cursor, carousels and three languages. Only the accent colour and the content change.",
    discipline: "fullstack",
    hue: 162,
    role: "Main developer",
    company: "House Group",
    period: "2026",
    links: [
      { label: "House of Media", url: "https://houseofmedia.media" },
      { label: "House of Digital", url: "https://houseofdigital.media" },
      { label: "House of Stories", url: "https://houseofstories.media" },
      { label: "House of AI", url: "https://houseofai.media" },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "GSAP ScrollTrigger",
      "Framer Motion",
      "Swiper",
      "Cloudflare Workers (OpenNext)",
      "Turnstile",
    ],
    stats: [
      { value: "4", label: "production sites" },
      { value: "3", label: "languages each" },
      { value: "1", label: "shared template" },
    ],
    problem:
      "Each agency needed its own identity and content, but one small team had to build and maintain all of them — and House of Media still ran on an old WordPress theme.",
    solution: [
      "One template, four repositories: language detection and www redirects in middleware, dictionaries per language, a magnifier lens on images, a contact modal opened by URL hash, a Consent Mode cookie banner and forms posting to the group's lead API.",
      "House of Media was migrated from WordPress to Next.js, with build scripts that convert images to WebP and add their dimensions, plus security headers and a Content-Security-Policy.",
    ],
    gallery: [
      { title: "The four Houses", match: "images/00" },
      { title: "Pinned horizontal hero", match: "video/" },
      { title: "House of Media", match: "images/hom" },
      { title: "House of Digital", match: "images/hod" },
      { title: "House of Stories", match: "images/hos" },
      { title: "House of AI", match: "images/hoai" },
    ],
  },
  {
    slug: "intranet-hg",
    name: "House Group Intranet",
    tagline: "Employee portal: time tracking, vacations, payslips, people and news.",
    summary:
      "A complete HR intranet for House Group: clock-in/out with calendar and stats, vacations and absences with approval flows, personal documents and payslips in private storage, directory and org chart, news, and modules admins can switch on and off.",
    discipline: "fullstack",
    hue: 24,
    role: "Sole developer",
    company: "House Group",
    period: "Aug – Sep 2026",
    access: "Internal tool — screenshots use local demo data.",
    cover: "images/02-home.webp",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma 6",
      "bcrypt + DB sessions",
      "Cloudflare R2",
      "react-big-calendar",
      "Docker",
    ],
    stats: [
      { value: "4", label: "roles with granular permissions" },
      { value: "10+", label: "modules that can be toggled" },
      { value: "25", label: "migrations in one month" },
    ],
    problem:
      "HR processes were spread across several SaaS tools and email: time tracking, vacation requests, payslips and company news had no common home.",
    solution: [
      "One portal per employee — home with birthdays and new joiners, my space (documents, payslips, vacations, absences, time tracking), news, people (directory, team, org chart), library, resources and B Corp impact documents.",
      "Personal files live in a private R2 bucket and are streamed only after a permission check. Superadmins manage roles and payroll access, developers can toggle modules, and every admin action is audited.",
    ],
    gallery: [
      { title: "Portal", match: "images/[0-9]" },
      { title: "Mobile", match: "images/m" },
    ],
  },
  {
    slug: "beapolo-web",
    name: "beapolo.io",
    tagline: "AdTech marketing site in six languages, with interactive 3D ad demos.",
    summary:
      "Public site of BeApolo, House Group's data and AI adtech brand: premium audiences across CTV, audio, DOOH, rich media and display, with three.js rich-media demos and an internal gallery of ad proofs.",
    discipline: "fullstack",
    hue: 46,
    saturation: 80,
    lightness: 75,
    role: "Lead developer (120 of 133 commits)",
    company: "BeApolo · House Group",
    period: "Apr 2025 – Present",
    live: "https://beapolo.io",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "next-intl",
      "three.js",
      "recharts",
      "Firebase",
      "Cloudflare Workers (OpenNext)",
    ],
    stats: [
      { value: "6", label: "locales" },
      { value: "15", label: "landing sections" },
      { value: "5", label: "3D rich-media demos" },
    ],
    problem:
      "The original site was a static Apache build with dozens of hand-made demo folders. It was hard to translate, slow to update and didn't show the product's interactive formats well.",
    solution: [
      "A Next.js site on Cloudflare Workers with per-locale SEO (hreflang only for complete translations), Consent Mode v2 where GTM loads only after consent, and the group's shared lead form with Turnstile, honeypot and timing checks.",
      "An internal 'Comprobantes' tool lets admins upload whole rich-media folders to Firebase Storage, organise them in folders, reorder them, download them as ZIP and share previews with server-rendered Open Graph images.",
    ],
    gallery: [
      { title: "In motion", match: "video/" },
      { title: "Website", match: "images/[0-9]" },
      { title: "3D rich-media units", description: "three.js and canvas ad units, captured at 300×600.", match: "images/ad-" },
      { title: "Mobile", match: "images/m" },
    ],
  },
  {
    slug: "rich-media",
    name: "Rich Media Studio",
    tagline: "Interactive HTML5 ads — and the pipeline that makes producing them fast.",
    summary:
      "70+ interactive ads for brands like ASUS, Yamaha, Mustela or Disney: scratch-offs, 3D cubes, day-parting, mini-games and video formats — standardised into a machine-readable production spec, templates and a viewer tool, so new pieces are generated and checked in hours, not days.",
    discipline: "fullstack",
    hue: 96,
    role: "Rich media developer",
    company: "BeApolo · House Group",
    period: "2025 – Present",
    stack: [
      "HTML5",
      "CSS 3D",
      "Vanilla JS",
      "Canvas 2D",
      "Google Studio Enabler",
      "DV360 clickTag",
      "Python",
      "Claude Code",
      "Firebase Auth",
      "Firestore",
      "Firebase Storage",
    ],
    cover: "images/01-wall-interactive-formats.webp",
    stats: [
      { value: "70+", label: "ads in production" },
      { value: "25+", label: "interactive formats" },
      { value: "111", label: "pieces indexed by the viewer" },
      { value: "2", label: "roles in the Content Platform: admin & viewer" },
    ],
    problem:
      "Every rich-media ad was built from scratch with slightly different click tracking, sizes and footers, so deliveries were slow and QA caught the same mistakes again and again.",
    solution: [
      "I turned the work into a process: a written production standard (formats, click-tag wiring per ad server, layout, naming and a 7-point QA checklist) designed to be followed by an AI coding agent — 'copy a finished reference and adapt it' — plus starter templates.",
      "Config-driven components let non-developers change content: prize wheels, chatbot trees (with a visual editor I built), hotspot catalogues and game sprites. A Python build step inlines assets for hosts that break relative paths, and data feeds (a snow-report scraper, a pollen API) power dynamic creatives.",
      "A self-made Banner Viewer indexes every ad folder into a searchable live gallery at true size, for QA and for sales.",
      "The House Content Platform is where the finished work lives: a Firebase-backed library where sales browse the formats by model (Engage, Dynamic, Feel, Playable) and IAB size, preview them live in an iframe, group sizes into decks and share a link or download a ZIP. Admins upload a whole creative folder and asset paths are rewritten automatically on upload to Storage.",
    ],
    highlights: [
      {
        title: "Dynamic creative",
        body: "Day-parting that swaps copy, colour and products by local time, live countdowns, a decision-tree travel quiz and ads fed by scraped or public data.",
      },
      {
        title: "Interaction",
        body: "Custom touch and mouse drag with inertia, infinite carousels, canvas scratch-offs with an auto-hint, CSS 3D cubes, physics-like pour games and swipeable card stacks — all in vanilla JS within ad-weight limits.",
      },
      {
        title: "Content Platform",
        body: "A Firebase library (Auth, Firestore, Storage) with admin and viewer roles, so the sales team can find, preview and share the right format at the right size without sending zips around.",
      },
    ],
    gallery: [
      { title: "Format walls", match: "images/0[1-3]-" },
      { title: "In motion", description: "Recorded from the real ads.", match: "video/" },
      { title: "Produced ads", description: "Captured at true size (300×600).", match: "images/(0[4-9]|[1-4][0-9]|5[0-3])-" },
      { title: "Client pitch banners", description: "Vertical 300×600 concepts built for client pitches and shared through the Content Platform.", match: "images/pitch-" },
      { title: "Proposals, prototypes & tools", match: "images/(5[4-9]|[6-9][0-9])-" },
    ],
  },
  {
    slug: "mr-shake-shop",
    name: "Mr Shake Shop",
    tagline: "E-commerce web project built and maintained at Barcelona Code School.",
    summary: "E-commerce web project built and maintained during my internship at BCS.",
    discipline: "fullstack",
    hue: 30,
    live: "http://www.mrshake.shop/",
    stack: ["React", "Web"],
  },
  {
    slug: "goovide",
    name: "Goovide",
    tagline: "Final Degree Project — an interactive game experience.",
    summary: "Final Degree Project — an interactive game experience built in Unreal Engine.",
    discipline: "game",
    hue: 270,
    live: "https://grand-puppeteer.itch.io/goovide",
    stack: ["Unreal Engine", "Game"],
  },
  {
    slug: "into-the-groove",
    name: "Into The Groove",
    tagline: "A rhythm-driven interactive game experience.",
    summary: "A rhythm-driven interactive game experience built in Unity.",
    discipline: "game",
    hue: 190,
    live: "https://asynchron.itch.io/into-the-groove",
    stack: ["Unity", "Game"],
  },
];
