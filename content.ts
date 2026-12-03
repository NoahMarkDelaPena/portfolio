export const site = {
  name: "Noah Mark S. Dela Peña",
  short: "Noah Mark",
  role: "Software Engineer II",
  tagline: "full-stack software engineer",
  employer: "N90 Financing Corp",
  location: "Bulacan — Philippines",
  email: "noahmarkdelapena@gmail.com",
  phone: "+63 936 985 5162",
  phoneHref: "tel:+639369855162",
  resume: "/NoahMarkDelaPena-Resume.pdf",
  intro:
    "Full-stack engineer building production fintech in the Philippines — lending platforms, earned wage access and the tooling that keeps them running.",
  about: [
    "I am the main frontend developer of LendiQ, N90's loan origination and servicing platform, and a regular contributor to its NestJS and PostgreSQL backend. The work covers the whole lending lifecycle: deal pipeline, credit review, AI-assisted document extraction, loan documentation and e-signing, payment schedules and collections.",
    "I built Sari, a second lending product, as its sole developer — web app and API on Google Cloud, prototype to production. I led our frontend move to TanStack Start and React 19, and helped bring loan servicing in-house off a third-party vendor.",
    "Most of the job is talking to credit, legal and operations before writing anything. The rest is plumbing: DocuSign, Slack, Google Workspace, Gemini, 8x8, payment providers. Outside work I write Rust — pgView is a Postgres client I built because I wanted a faster one.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/NoahMarkDelaPena" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/noah-mark-dela-pe%C3%B1a-082441252/",
    },
  ],
};

export type Role = {
  title: string;
  org: string;
  mode: string;
  period: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: "Software Engineer II",
    org: "N90 Financing Corp",
    mode: "Full-time · Hybrid",
    period: "Sep 2024 — present",
    bullets: [
      "Main frontend developer of LendiQ, the loan origination and servicing platform, and a regular contributor to its NestJS / PostgreSQL backend.",
      "Shipped across the full lending lifecycle — deal pipeline, credit review, AI-assisted document extraction, loan documentation and e-signing, payment schedules, collections.",
      "Built Sari, a second lending product, as sole developer: web app and API on Google Cloud, prototype to production.",
      "Led the frontend move to TanStack Start and React 19; contributed to the in-house loan servicing system that replaced a third-party vendor.",
      "Co-wrote the IT disaster recovery plan, backup runbooks, PR review rules and cross-team change policies.",
    ],
  },
  {
    title: "Software Engineer",
    org: "AgadPay",
    mode: "Part-time",
    period: "Aug 2025 — present",
    bullets: ["Build and support AgadPay's earned wage access app."],
  },
  {
    title: "Software Engineer",
    org: "Founders Launchpad",
    mode: "Remote",
    period: "May 2024 — present",
    bullets: [
      "Build and maintain the accelerator's application tool and website.",
      "Joined as a Software Engineer Intern (May — Jul 2024).",
    ],
  },
  {
    title: "Web and Mobile Development Intern",
    org: "Cauld & Clark IT Solutions",
    mode: "Internship",
    period: "Jan 2024 — May 2024",
    bullets: [
      "Built features for the company web app with Next.js, Tailwind CSS and Mantine UI.",
      "Lead developer of one of the system's mobile apps — Expo, React Native, GraphQL, Apollo Client.",
    ],
  },
];

export type Entry = {
  name: string;
  year: string;
  summary: string;
  stack: string[];
  /** Live deployment, if one is still up. */
  href?: string;
  /** Source repository, if public. */
  repo?: string;
  image?: string;
  /** Drawn brand mark, for projects with no screenshot worth showing. */
  mark?: "tabi" | "pgview";
  team?: string[];
};

export const work: Entry[] = [
  {
    name: "Tabi",
    year: "2026",
    summary:
      "An offline-first budget app for Android and iOS — no server, no account. Everything lives in SQLite on the phone and a backup file carries it to the next one. Receipts are read on-device and the photo is thrown away.",
    stack: ["Expo", "React Native", "TypeScript", "SQLite", "ML Kit"],
    repo: "https://github.com/NoahMarkDelaPena/Tabi",
    mark: "tabi",
  },
  {
    name: "pgView",
    year: "2026",
    summary:
      "A fast, native Postgres client for Windows. Browse and edit tables with review-before-commit transactions, inspect definitions and run SQL. Single self-contained binary — fonts, icons and themes embedded.",
    stack: ["Rust", "GPUI", "PostgreSQL"],
    repo: "https://github.com/NoahMarkDelaPena/pgView",
    mark: "pgview",
  },
  {
    name: "EduConnect",
    year: "2024",
    summary:
      "A collaboration platform for educators — posts, realtime threads and media, built around a Nest API.",
    stack: ["Next.js", "NestJS", "MongoDB", "Socket.IO", "Zustand"],
    href: "https://educonnect-ten.vercel.app/",
    image: "/projects/EduConnect.png",
    team: ["Carl James Roxas", "Kevin Roy Sta Cruz"],
  },
  {
    name: "Daily Time Record",
    year: "2024",
    summary:
      "Attendance system for students and staff — time in/out, corrections and exportable period reports.",
    stack: ["Next.js", "Supabase", "shadcn/ui"],
    href: "https://dtr-two.vercel.app/",
    image: "/projects/dtr.png",
  },
  {
    name: "Smart Plastic Bottle Bin",
    year: "2023",
    summary:
      "Capstone web console for an IoT reverse vending machine: deposit tracking, rewards and live device state.",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
    image: "/projects/SmartBin.png",
    team: ["Carl James Roxas"],
  },
  {
    name: "Loan Management System",
    year: "2023",
    summary:
      "Django application for recording client loans, schedules and payments, with an MVC-shaped admin.",
    stack: ["Python", "Django", "SQLite", "jQuery"],
    repo: "https://github.com/NoahMarkDelaPena/loan-management-system",
    image: "/projects/loan.png",
    team: ["Carl James Roxas"],
  },
  {
    name: "CareMed",
    year: "2023",
    summary:
      "Landing page for a medical service, built for a frontend coding contest.",
    stack: ["Next.js", "shadcn/ui", "Tailwind CSS"],
    href: "https://solid-adventure-meek.vercel.app/",
    image: "/projects/caremed.png",
  },
];

export const designs: Entry[] = [
  {
    name: "VoiceOut",
    year: "2024",
    summary: "Anonymous posting platform — identity, tone and moderation UI.",
    stack: ["Figma"],
    href: "https://www.figma.com/file/mKECFmNy4AHAaWinmYuk1t/VoiceOut",
    image: "/designs/voiceout.png",
  },
  {
    name: "Samsung Health, redesigned",
    year: "2023",
    summary:
      "A full pass over Samsung Health's information density and navigation.",
    stack: ["Figma"],
    href: "https://www.figma.com/file/CqPfetg6VgzJWnqEyvxkqk/Core-Plus-Weekly-Challenge",
    image: "/designs/samsung.png",
  },
  {
    name: "Smart Bottle Bin",
    year: "2023",
    summary: "Product and console design for the capstone IoT project.",
    stack: ["Figma", "Photoshop"],
    href: "https://www.figma.com/file/3vXBtNmeCZ6wOlEQBk7sSM/Capstone",
    image: "/projects/SmartBin.png",
  },
  {
    name: "Gameplayed",
    year: "2023",
    summary: "Landing page concept for a games community.",
    stack: ["Figma", "Photoshop"],
    href: "https://www.figma.com/file/0SRYWSIohroac3TuuZKnYm/WST",
    image: "/designs/gameplayed.png",
  },
  {
    name: "Portfolio 2023",
    year: "2023",
    summary: "An earlier iteration of this site.",
    stack: ["Figma"],
    href: "https://www.figma.com/file/1rLnakkRUUxTRdjs7Plgaz/Portfolio",
    image: "/designs/portfolio2023.png",
  },
  {
    name: "Portfolio 2022",
    year: "2022",
    summary: "The first one. Kept here for the record.",
    stack: ["Figma"],
    href: "https://www.figma.com/file/N33zQYe4g6CUxjJOKtHmYb/POSHED-Tutorial-Portfolio",
    image: "/designs/portfolio2022.png",
  },
];

export const capabilities = [
  {
    title: "Features, end to end",
    body: "I take a feature from the schema change to the screen — migration, endpoint, state, UI, and the rollout. No handoff in the middle.",
  },
  {
    title: "Frontend",
    body: "React 19, TanStack Start/Router/Query and Next.js. Component APIs and design systems that survive the next redesign.",
  },
  {
    title: "Backend and data",
    body: "NestJS and TypeORM over PostgreSQL — REST, GraphQL and Socket.io, plus the migrations and production data fixes nobody volunteers for.",
  },
  {
    title: "Integrations, infra and AI",
    body: "DocuSign, Slack, Google Workspace, 8x8 and payment providers on Cloud Run and Cloud SQL; Gemini and Claude APIs doing document extraction inside the product.",
  },
];

export const facts = [
  { label: "Role", value: "Software Engineer II — N90 Financing Corp" },
  { label: "Based", value: "Bulacan, Philippines" },
  {
    label: "Core",
    value:
      "TypeScript · React · Next.js · TanStack Start · NestJS · Supabase · PostgreSQL",
  },
  { label: "Also", value: "Rust (working) · Go (working) · Python" },
  {
    label: "Cloud",
    value: "Google Cloud · AWS · Docker · GitHub Actions · Terraform (basic)",
  },
  { label: "AI", value: "Claude and Gemini APIs · Claude Code · Codex" },
  { label: "Degree", value: "BS Information Technology, Bulacan State — 2024" },
];
