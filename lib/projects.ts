export type ProjectCategory = "all" | "frontend" | "backend" | "realtime";

export type Project = {
  id: string;
  title: string;
  problem: string;
  solution: string;
  tech: string[];
  impact: string;
  github: string;
  live: string | null;
  categories: ProjectCategory[];
  image: {
    src: string;
    alt: string;
  };
};

export const projectFilters: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "realtime", label: "Real-time" },
];

export const projects: Project[] = [
  {
    id: "inkspire",
    title: "Inkspire – Notion-style workspace",
    problem:
      "Teams needed a Notion-like collaborative workspace without heavy infra and cost.",
    solution:
      "Full workspace with JWT auth, PostgreSQL (Prisma), Redis caching and serverless Cloudflare Workers.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Redis", "Cloudflare Workers"],
    impact: "Scaled 10× traffic while cutting infra costs by ~50%.",
    github: "https://github.com/imdarshan19/inkspire",
    live: "https://inkspire-beta-ten.vercel.app/",
    categories: ["all", "frontend", "backend"],
    image: {
      src: "/projects/inkspire.png",
      alt: "Inkspire app preview showing blog cards UI",
    },
  },
  {
    id: "quickseat",
    title: "QuickSeat – Ticketing platform",
    problem:
      "Movie ticket booking needed real-time seat availability and reliable payments.",
    solution:
      "Real-time reservations with Stripe, MongoDB tuning, background jobs and API caching to avoid race conditions.",
    tech: ["Node.js", "MongoDB", "Stripe", "Redis", "React"],
    impact: "High booking reliability and consistent payment flows under load.",
    github: "https://github.com/imdarshan19/quickseat",
    live: "https://quick-seat-beta.vercel.app/",
    categories: ["all", "backend", "realtime"],
    image: {
      src: "/projects/quickseat.png",
      alt: "QuickSeat app preview showing a movie hero screen",
    },
  },
  {
    id: "codesync",
    title: "CodeSync – Live code editor",
    problem:
      "Developers wanted real-time collaborative coding without relying on third‑party SaaS.",
    solution:
      "Web-based editor with Socket.io rooms, shared cursors and synced edits using Monaco Editor.",
    tech: ["Node.js", "Socket.io", "React", "Monaco Editor"],
    impact:
      "Smooth real-time pair programming and interview sessions with low latency.",
    github: "https://github.com/imdarshan19/codesync",
    live: "https://code-sync-five-olive.vercel.app/",
    categories: ["all", "realtime", "frontend"],
    image: {
      src: "/projects/codesync.png",
      alt: "CodeSync app preview showing collaborative editor UI",
    },
  },
];

