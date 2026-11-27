// Single source for all site copy. Mirrors the private portfolio.md in ~/Documents/resume.

export const profile = {
  name: "Shreyansh Gupta",
  title: "Product Engineer",
  tagline:
    "I take products from the first commit to the people using them, and I stay for the incidents after launch. Right now that's v2, version control for agent-made video. On the side I make small interaction studies.",
  location: "Darjeeling, India",
  hours: "Open to US hours",
  email: "gshrey258@gmail.com",
  github: "https://github.com/shrey258",
  linkedin: "https://linkedin.com/in/shrey258",
  x: "https://x.com/shreyg258",
  xHighlights: "https://x.com/shreyg258/highlights",
  cal: "https://cal.com/shrey258/15min",
  resume: "/Shreyansh_Gupta_Resume.pdf",
};

export type Role = {
  company: string;
  title: string;
  dates: string;
  summary: string;
  highlights?: string[];
  tags: string[];
  /** Shown on a light plate. `baked`: the file already includes its own plate. Without a logo, the initial is used. */
  logo?: { src: string; bg?: string; baked?: boolean };
};

export const roles: Role[] = [
  {
    company: "Agent Native",
    title: "Software Engineer · Contract",
    dates: "Oct 2026 – now",
    summary:
      "v2 is version control for videos made with coding agents. I built its Go CLI from an empty repo, joined it to the first version of the v2.video site, launched it publicly and kept running it.",
    highlights: [
      "Designed the storage. Git tracks the recipe and a sha256 store holds the media. I tested git-lfs and git-annex first, and on a 2 GB clip they cost about 4.3 GB of extra disk. v2 costs 0 MB, and restores come back byte for byte.",
      "Made the CLI and the site one product, with a shared data model and CLI login you approve in the browser.",
      "Launched it publicly with a one-line installer, signed releases and self-update, then watched it through a PostHog funnel and Sentry.",
      "Made pushes resumable and moved existing media with hash-checked copy jobs that pick up where they stopped.",
      "Closed the paths a cloned project or a stranger's comment could use to run code or steer your agent. The CLI is open source under MIT.",
    ],
    tags: ["Go", "React", "Convex", "Clerk", "PostHog"],
    logo: { src: "/logos/v2.svg", bg: "#110f0a" },
  },
  {
    company: "Vibecode",
    title: "Software Engineer",
    dates: "Feb – Sep 2026",
    summary:
      "The mobile app that builds mobile apps. 131 merged PRs across the app, a Go routing proxy and the agent sandbox.",
    highlights: [
      "Shipped 7 LLMs end to end, including Opus 5, Fable 5.1 and GPT-6 Astra. Each one touched the model picker, routing and per-token pricing in the Go proxy, and the sandbox image.",
      "Built most of the agent eval harness that runs on every PR. Its LLM judge reads the real tool calls, so an agent can't pass by repeating itself.",
      "Built billing: trials that need a card and convert on their own, a 7-day grace period before a downgrade, new auto-reload tiers.",
      "Led the Amplitude → Mixpanel migration, ~12k lines across backend, web and iOS.",
      "Root-caused production incidents, like a rate limiter that gave every customer one shared bucket.",
      "Moved the app to Expo SDK 54 and React Native 0.81, and made subagent tool calls stream at any depth in the agent UI.",
    ],
    tags: ["TypeScript", "Go", "LLM Platform", "Billing", "Expo"],
    logo: { src: "/logos/vibecode.png", baked: true },
  },
  {
    company: "Fleek.xyz",
    title: "Frontend Engineer · Contract",
    dates: "Aug – Dec 2025",
    summary:
      "Full-stack work across 6 repos under a frontend title. Built a React + Tauri desktop app from scratch that holds 60fps in data-heavy views.",
    highlights: [
      "Tailwind component design system shared across production codebases.",
      "Shipped public browsing, @mention autocomplete and a profanity filter for AI prompts in the social app.",
      "Moved media to Cloudflare R2, added Statsig remote config, and ran a FLUX image bot on Fly.io.",
    ],
    tags: ["TypeScript", "React", "Tauri", "Cloudflare R2"],
    logo: { src: "/logos/fleek.png", bg: "#111" },
  },
  {
    company: "Gomini",
    title: "Founding Engineer",
    dates: "Mar 2025 – Feb 2026",
    summary:
      "Built the Flutter app and Supabase backend 0 → 1 as the sole engineer, before the company incorporated. It became the company’s digital sales channel.",
    highlights: [
      "Built Razorpay payments and Flexi-Pay subscriptions, with a fail-safe for payments that never finish.",
      "Also KYC uploads with live status, referral deep links, push notifications and shared-element transitions.",
    ],
    tags: ["Flutter", "Supabase", "Riverpod", "Razorpay"],
    logo: { src: "/logos/gomini.png" },
  },
  {
    company: "Subscart",
    title: "Software Engineer",
    dates: "Mar – Jun 2025",
    summary: "Built a subscription platform in Flutter, Node.js and MongoDB, with 10+ REST APIs and optimistic UI.",
    tags: ["Flutter", "Node.js", "MongoDB"],
  },
  {
    company: "Iotree Minds",
    title: "Mobile Engineer",
    dates: "Dec 2024 – Mar 2025",
    summary:
      "Built launch features for a client’s Flutter matchmaking app, which got 500+ downloads in its first month, including the “My Clients” module for matchmakers.",
    tags: ["Flutter", "APIs"],
  },
  {
    company: "IIT Madras · 5G Testbed",
    title: "Research Intern",
    dates: "2023, 2024",
    summary: "Built a 1 Gbps Python speed-test server that held under 5% variance, and a Flutter app that shows live readings.",
    tags: ["Python", "Networking", "Flutter"],
    logo: { src: "/logos/institution.svg" },
  },
];

export type Project = {
  name: string;
  line: string;
  detail: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    name: "v2",
    line: "Version control for videos made with coding agents.",
    detail:
      "The open-source Go CLI I built at Agent Native. It saves every version with the prompt that made it and pushes it to v2.video to share. Media lives in a content-addressed store next to git, so a restore costs no extra disk.",
    tags: ["Go", "Cloudflare R2", "Claude Code"],
    href: "https://github.com/agentnativeinc/v2",
  },
  {
    name: "Email Tracker",
    line: "Gmail open and click tracking with no badge or signature in your email.",
    detail:
      "You host the Go server yourself. The Chrome extension rewrites your Sent copy through the Gmail API, so opening it on your phone doesn’t count as a read.",
    tags: ["Go", "Postgres", "Chrome Extension", "Gmail API"],
    href: "https://emailtracker.shrey258.com",
  },
  {
    name: "Flag Me",
    line: "An AI shopping assistant before ChatGPT had one.",
    detail:
      "Gemini turns a person’s details into specific gifts, then scrapers pull live prices from Amazon, Flipkart and Myntra with affiliate links.",
    tags: ["Flutter", "FastAPI", "Gemini"],
    href: "https://github.com/shrey258/flag_me",
  },
  {
    name: "Video Editor Agent",
    line: "Edit video by talking to it.",
    detail:
      "Gemini parses plain-English edits into trims, cuts and speed changes on an FFmpeg backend, with a sprite-sheet timeline for instant scrubbing.",
    tags: ["Next.js", "FastAPI", "FFmpeg", "Gemini"],
    href: "https://video-editor-agent.vercel.app",
  },
  {
    name: "CampusApp",
    line: "Attendance, timetable and grades for SRM students.",
    detail: "A Flutter and Riverpod app I still maintain.",
    tags: ["Flutter", "Riverpod"],
    href: "https://apps.apple.com/in/app/campus-app-the-all-in-one/id6760725730",
  },
];

export const writing = [
  {
    title: "Building a receipt printer animation in React Native",
    where: "React Native Components",
    href: "https://reactnativecomponents.com/articles/building-a-receipt-printer-animation-in-react-native",
  },
];

export type LabItem = {
  title: string;
  tech: string;
  src: string;
  width: number;
  height: number;
};

// Phone-sized clips first, then the two wide ones; the layout follows their shape.
export const lab: LabItem[] = [
  { title: "Receipt printer", tech: "Reanimated", src: "receipt", width: 540, height: 1174 },
  { title: "Liquid glass login", tech: "Reanimated", src: "login", width: 540, height: 1174 },
  { title: "Water reflection", tech: "Expo", src: "reflection", width: 540, height: 1174 },
  { title: "Paparazzi loader", tech: "CSS keyframes", src: "paparazzi", width: 540, height: 1174 },
  { title: "Voice gradient", tech: "Skia", src: "grok-gradient", width: 540, height: 1174 },
  { title: "Pin preview", tech: "Gesture Handler", src: "pinterest-overlay", width: 540, height: 1174 },
  { title: "Fluid form", tech: "Reanimated", src: "fluid-form", width: 540, height: 1174 },
  { title: "iPod dictation", tech: "SwiftUI", src: "ipod-speech", width: 540, height: 1174 },
  { title: "Profile card", tech: "Motion", src: "profile-card", width: 1280, height: 830 },
  { title: "X-ray", tech: "Pure CSS", src: "xray", width: 1280, height: 838 },
];
