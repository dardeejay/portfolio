export const profile = {
  name: "Dardee Jay Calura",
  role: "Software Engineer",
  location: "Olongapo City, Philippines",
  email: "dardeejay.calura28@gmail.com",
  summary:
    "I build AI chat agents, RAG pipelines and full-stack web apps with Next.js and NestJS. The chat agents embed on WordPress, Shopify, or any framework. I deploy them with Docker and CI/CD.",
  socials: {
    linkedin: "https://www.linkedin.com/in/dardee-jay-calura",
    github: "https://github.com/dardeejay",
  },
};

export type Job = {
  company: string;
  role: string;
  period: string;
  start: string; // ISO month, for structured data
  end?: string;
  location: string;
  bullets: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    company: "Nalu Services",
    role: "Software Engineer",
    period: "Mar 2023 — Present",
    start: "2023-03",
    location: "Remote (US hours) · Philadelphia, PA",
    bullets: [
      "Led a 3-person development team across 3 concurrent projects, writing code while handling task breakdown, code reviews, and technical guidance.",
      "Built Nalu AI (rebranded Noevora), a multi-tenant platform for creating and embedding AI chat agents.",
      "Built a RAG knowledge-base pipeline: PDF, DOCX and Markdown uploads, URL and sitemap import, ZIP export/import, and a background embedding worker.",
      "Built a chat widget that embeds on WordPress, Shopify, or any framework, streaming replies over Server-Sent Events with interactive UI blocks and image-vision attachments.",
      "Built per-agent AI skills: Google Calendar booking, conversational lead capture, image generation, and live-data lookups through MCP servers.",
      "Secured public chat access with signed JWTs, origin allowlists, revocable preview links, an SSRF guard, encrypted secrets, and rate and usage limits.",
      "Built an admin dashboard with agent analytics, chat logs, token-usage tracking, per-agent theming, and a visual workflow builder.",
      "Designed a CI/CD pipeline for multiple websites, later moving deploys to Docker and Coolify across UAT and production with GitHub Actions checks.",
      "Developed custom WordPress themes, plugins and features across production websites, and standardized local development on Docker.",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "LangChain", "OpenAI", "Weaviate", "Docker", "WordPress"],
  },
  {
    company: "Stratpoint Technologies",
    role: "Full-Stack Developer III (Contract)",
    period: "May — Sep 2026",
    start: "2026-05",
    end: "2026-09",
    location: "Hybrid · Philippines",
    bullets: [
      "Migrated MPTC's Cebu-Cordova Link Expressway (CCLEX) internal tools from OutSystems to a Next.js and NestJS monorepo on microservices backed by Microsoft SQL Server.",
      "Ported existing screens, workflows and business logic with full feature parity, keeping behavior unchanged for end users.",
      "Used Claude Code for planning, implementation, code review and testing to speed up the rewrite.",
      "Reviewed teammates' pull requests to keep the migrated codebase consistent and true to the original behavior.",
    ],
    tags: ["Next.js", "NestJS", "Microservices", "SQL Server", "Claude Code"],
  },
  {
    company: "Invisible Arts (InvizArts)",
    role: "Software Engineer (Contract)",
    period: "Mar — May 2026",
    start: "2026-03",
    end: "2026-05",
    location: "Remote · US client",
    bullets: [
      "Built an AI-driven scenario simulation training module for the U.S. Marines, with LLM-powered characters reacting to trainees in real time on in-room screens.",
      "Developed a Next.js frontend and Python backend, including a map builder for designing scenarios and placing interactive AI characters.",
      "Gave characters spoken voices with text-to-speech and grounded their behavior in scenario material with RAG.",
      "Integrated self-hosted open-weight LLMs so characters stayed in role during training scenarios.",
    ],
    tags: ["Next.js", "Python", "RAG", "TTS", "Open-weight LLMs"],
  },
  {
    company: "Skydev Solutions Inc.",
    role: "Software Engineer",
    period: "Jul 2024 — Feb 2025",
    start: "2024-07",
    end: "2025-02",
    location: "On-site · Subic, Philippines",
    bullets: [
      "Built internal tools for Skybar, including a custom menu CMS and an ordering system.",
      "Worked on live-streaming features for Volume.com using Django, and developed its TV apps, including Roku.",
      "Worked on R&D for an AI story-point estimator using the Monday.com and GitHub APIs; concluded that tickets alone lacked the context for reliable estimates and recommended against rollout.",
      "Practiced Extreme Programming: pair programming, test-driven development, and continuous integration.",
    ],
    tags: ["Next.js", "Prisma", "PostgreSQL", "Django", "Roku", "Node.js"],
  },
];

export type Project = {
  slug: string;
  name: string;
  url?: string;
  repo?: string;
  description: string;
  tags: string[];
  image: "noevora" | "schematic" | "segara" | "carina" | "crab" | "space";
  /** True when `image` is a screenshot of the project, not cover art. */
  screenshot?: boolean;
};

export const projects: Project[] = [
  {
    slug: "noevora",
    name: "Nalu AI (Noevora)",
    url: "https://noevora.ai",
    description:
      "A platform for businesses to build AI chat agents trained on their own content and embed them on WordPress, Shopify, or any website. Agents answer from a RAG knowledge base, book meetings, capture leads, and pull live data, with an admin dashboard for analytics and chat logs.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "LangChain", "OpenAI", "Weaviate", "Docker"],
    image: "noevora",
    screenshot: true,
  },
  {
    slug: "schematic",
    name: "Schematic for WooCommerce",
    url: "https://hawkenterprises.com/schematic/1/",
    description:
      "A WordPress plugin that turns exploded parts diagrams into shoppable pages. Each numbered part on the drawing matches a kit in a table with its description, a zoomable kit preview and an Add to Cart button. Built for Hawk Enterprises, a floor-care equipment maker.",
    tags: ["PHP", "WordPress", "WooCommerce", "JavaScript"],
    image: "schematic",
    screenshot: true,
  },
  {
    slug: "segara",
    name: "Segara Hotels Subic",
    url: "https://segarareact.vercel.app",
    description:
      "A brochure-style website for Segara Hotels showcasing services, amenities and rooms, with Facebook Messenger and email integration for guest inquiries.",
    tags: ["React", "JavaScript", "Bootstrap 5", "CSS"],
    image: "segara",
    screenshot: true,
  },
  {
    slug: "cosmic-canvas",
    name: "Cosmic Canvas",
    repo: "https://github.com/dardeejay/cosmic-canvas",
    description:
      "A gallery of the universe built on NASA's Astronomy Picture of the Day and Mars Rover APIs, with scroll-driven reveals and stacked sections. This portfolio borrows its look.",
    tags: ["JavaScript", "Tailwind CSS", "NASA APIs"],
    image: "space",
  },
];

/** Skills by group, most important first: the home page shows the first few with logos. */
export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI & Data Science",
    items: ["OpenAI API", "Anthropic API", "Gemini API", "LangChain", "LangGraph", "RAG", "AI Agents", "Tool Calling", "MCP", "Text-to-Speech", "Open-weight LLMs", "Vector Databases", "Weaviate", "pgvector", "Ollama", "LM Studio", "Hugging Face", "PyTorch", "TensorFlow", "scikit-learn", "pandas", "NumPy", "Jupyter", "Google Colab", "Matplotlib", "Plotly", "Power BI", "Tableau"],
  },
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "C#", "Go", "C", "C++", "Dart", "Kotlin", "Swift", "HTML", "CSS", "Bash", "SQL"] },
  { group: "Frameworks", items: ["Next.js", "NestJS", "React", "WordPress", "Node.js", "React Native", "FastAPI", "Express", "Astro", "Laravel", "Django", "Tailwind CSS", "jQuery", "Storybook", "WooCommerce", "Shopify"] },
  { group: "Data", items: ["PostgreSQL", "SQL Server", "Supabase", "Redis", "MySQL", "Firebase", "Prisma", "phpMyAdmin", "REST APIs", "Microservices", "JWT Auth", "SSE Streaming", "Job Queues"] },
  { group: "DevOps & Tools", items: ["Docker", "GitHub Actions", "AWS", "Claude Code", "Kubernetes", "Coolify", "Vercel", "Cloudflare", "Nginx", "n8n", "Linux", "Git", "GitHub", "GitLab", "GCP", "Azure", "Playwright", "Cypress", "Jest", "Postman"] },
  { group: "Project & Collaboration", items: ["Jira", "Notion", "Slack", "Figma", "Linear", "YouTrack", "Trello", "monday.com", "Obsidian", "Miro", "Google Workspace", "Discord", "Google Meet", "Zoom", "Microsoft Teams"] },
];

export const education = [
  { school: "Gordon College", detail: "BS Computer Science", place: "Olongapo City" },
  { school: "AWS re/Start", detail: "Edukasyon.ph", place: "Remote" },
];

/** Primary site sections. Shared by the nav, footer and structured data. */
export const nav = [
  { href: "/about", label: "About", description: "Background, skills and education." },
  { href: "/experience", label: "Experience", description: "Roles at Nalu Services, Stratpoint, InvizArts and Skydev." },
  { href: "/projects", label: "Projects", description: "Noevora, Schematic for WooCommerce, Segara Hotels and Cosmic Canvas." },
  { href: "/contact", label: "Contact", description: "Email, LinkedIn and GitHub." },
];
