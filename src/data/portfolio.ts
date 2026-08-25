import {
  Bot,
  Boxes,
  Braces,
  Brain,
  Cloud,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";

import { XIcon } from "@/components/icons/x-icon";

/* -------------------------------------------------------------------------- */
/*  This file is the single source of truth for the entire portfolio.          */
/*  Every component maps over the exported arrays below — adding a project,    */
/*  a skill group or a job is a data edit, never a component edit.             */
/* -------------------------------------------------------------------------- */

/** Accent keys are mapped to concrete Tailwind classes in src/lib/accents.ts. */
export type Accent = "cyan" | "violet" | "emerald" | "amber";

/* ----------------------------------- Site --------------------------------- */

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const site = {
  name: "Asanka Wijesooriya",
  /** Rendered uppercase in the hero. */
  displayName: "ASANKA WIJESOORIYA",
  title: "AI/ML Engineer | Generative AI & LLM Agent Systems",
  tagline:
    "Building and shipping Generative AI systems end-to-end — from multi-agent LLM orchestration to containerized AWS deployments.",
  description:
    "AI/ML Engineer specialising in RAG pipelines, autonomous LLM agents and production MLOps on AWS.",
  /** Drop the file in /public with this exact name to enable the CV button. */
  resumeUrl: "/Asanka_Wijesooriya_AI_Engineer_Resume.pdf",
  /** Hero portrait — replace /public/profile.jpg with your own photo. */
  avatar: "/profile.jpg",
  avatarAlt: "Asanka Wijesooriya",
  url: "https://asanka-ai.vercel.app",
  availability: "Open to AI/ML Engineer roles",
} as const;

export const contact = {
  email: "ramwijesooriya@gmail.com",
  phone: "+94 76 450 1405",
  phoneHref: "tel:+94764501405",
  location: "Colombo, Sri Lanka",
} as const;

export const contactChannels = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
  { label: "Phone", value: contact.phone, href: contact.phoneHref, icon: Phone },
  { label: "Location", value: contact.location, href: null, icon: MapPin },
] satisfies { label: string; value: string; href: string | null; icon: LucideIcon }[];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/ramwijesooriya", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/asanka-wijesooriya-7a9185269/",
    icon: Linkedin,
  },
  { label: "X", href: "https://x.com/ramwijesooriya", icon: XIcon },
];

/* ------------------------------- Navigation ------------------------------- */

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

/* ---------------------------------- About --------------------------------- */

export const about = {
  heading: "About Me",
  body: "I am an AI/ML Engineer specialized in turning LLM prototypes into deployed, billable products. With a strong foundation in Software Engineering from Sabaragamuwa University of Sri Lanka, I focus on building RAG pipelines, autonomous AI agents, and scalable ML architectures using Python, FastAPI, and Next.js. I prioritize clean REST APIs, reproducible Docker builds, and zero-downtime CI/CD pipelines.",
  /** Small stat strip rendered beside the bio. */
  stats: [
    { value: "4+", label: "Production AI systems shipped" },
    { value: "End-to-end", label: "Prototype → deployed product" },
    { value: "BSc", label: "Software Engineering, SUSL" },
  ],
  focus: [
    "RAG & semantic search pipelines",
    "Autonomous multi-agent orchestration",
    "Dockerised FastAPI microservices",
    "Zero-downtime CI/CD on AWS",
  ],
} as const;

/* ---------------------------------- Skills -------------------------------- */

export type SkillCategory = {
  title: string;
  icon: LucideIcon;
  accent: Accent;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Generative AI & LLM",
    icon: Brain,
    accent: "cyan",
    skills: [
      "RAG",
      "Multi-Agent Systems",
      "LangChain",
      "LangGraph",
      "Google Gemini",
      "Groq",
      "Prompt Engineering",
      "Embeddings",
      "Semantic Search",
    ],
  },
  {
    title: "Machine Learning",
    icon: Bot,
    accent: "violet",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Hugging Face",
      "OpenCV",
      "Facebook Prophet",
    ],
  },
  {
    title: "Vector DBs & Data",
    icon: Database,
    accent: "emerald",
    skills: ["Pinecone", "Qdrant", "ChromaDB", "Redis", "PostgreSQL", "Supabase"],
  },
  {
    title: "Backend & Full-Stack",
    icon: Braces,
    accent: "cyan",
    skills: ["Python", "FastAPI", "Next.js", "React.js", "TypeScript", "SQL"],
  },
  {
    title: "MLOps & Cloud",
    icon: Cloud,
    accent: "amber",
    skills: ["Docker", "AWS (EC2)", "GitHub Actions", "CI/CD", "Nginx"],
  },
];

/** Flat marquee strip under the hero — derived, so it never drifts from above. */
export const heroMarquee: string[] = [
  "LangGraph",
  "RAG",
  "FastAPI",
  "Google Gemini",
  "Pinecone",
  "Docker",
  "AWS EC2",
  "Next.js",
  "PyTorch",
  "Redis",
  "LangChain",
  "GitHub Actions",
  "PostgreSQL",
  "Groq",
];

/* --------------------------------- Projects ------------------------------- */

export type Project = {
  /** Stable id — also used as the DOM key. */
  slug: string;
  title: string;
  /** One-line positioning statement shown under the title. */
  subtitle: string;
  description: string;
  /** Architecture bullets surfaced on the card for fast technical scanning. */
  highlights: string[];
  tech: string[];
  /** Omit (or leave empty) and the button is simply not rendered. */
  demoUrl?: string;
  repoUrl?: string;
  /** Anything /public can serve: the generated SVG, or a real screenshot. */
  thumbnail: string;
  accent: Accent;
};

export const projects: Project[] = [
  {
    slug: "tripmate-ai",
    title: "TripMate AI",
    subtitle: "Multi-Agent AI Travel Planner",
    description:
      "Architected a multi-agent system using LangGraph and Groq to convert natural-language requests into structured itineraries. Deployed via FastAPI and PostgreSQL on Render.",
    highlights: [
      "LangGraph state machine coordinating planner, researcher and budget agents",
      "Groq inference for sub-second itinerary generation",
      "FastAPI + PostgreSQL persistence layer deployed on Render",
    ],
    tech: ["Groq", "LangGraph", "FastAPI", "PostgreSQL"],
    demoUrl: "https://tripmate-6shn.onrender.com/",
    repoUrl:
      "https://github.com/ramwijesooriya/TripMate-AI-End-to-End-Multi-Agent-Travel-Planner-with-Groq-LangGraph-PostgreSQL-FastAPI",
    thumbnail: "/thumbnails/tripmate-ai.svg",
    accent: "cyan",
  },
  {
    slug: "ai-researchpro",
    title: "AI ResearchPro",
    subtitle: "Generative AI SaaS Platform",
    description:
      "End-to-end RAG pipeline combining Gemini and Tavily for citation-backed research. Full-stack Next.js app with Lemon Squeezy subscription billing integration.",
    highlights: [
      "Retrieval pipeline chaining Tavily web search with Gemini synthesis",
      "Every answer grounded with inline, verifiable citations",
      "Lemon Squeezy subscriptions with webhook-driven entitlement checks",
    ],
    tech: ["Next.js", "FastAPI", "Google Gemini", "Tavily"],
    demoUrl: "https://ai-research-saas-3p9q.vercel.app/",
    repoUrl: "https://github.com/ramwijesooriya/ai-research-saas",
    thumbnail: "/thumbnails/ai-researchpro.svg",
    accent: "violet",
  },
  {
    slug: "smart-shop-ai-agent",
    title: "Smart Shop AI Agent",
    subtitle: "Autonomous E-commerce Assistant",
    description:
      "Autonomous multi-tool shopping agent routing queries between structured inventory and semantic policy search. Optimized with Redis token-bucket rate limiting and containerized with Docker.",
    highlights: [
      "Tool-router deciding between SQL inventory lookups and Pinecone policy retrieval",
      "Redis token-bucket rate limiting to control per-user LLM spend",
      "Reproducible Docker build for one-command deployment",
    ],
    tech: ["LangChain", "Gemini 2.0 Flash", "Pinecone", "Redis", "Docker"],
    // No public deployment — the Live Demo button is omitted for this card.
    repoUrl: "https://github.com/ramwijesooriya/smart-shop-bot",
    thumbnail: "/thumbnails/smart-shop-ai-agent.svg",
    accent: "emerald",
  },
  {
    slug: "house-price-predictor",
    title: "House Price Predictor",
    subtitle: "End-to-End MLOps Platform",
    description:
      "Production ML application returning real-time valuations. Orchestrated zero-downtime CI/CD pipeline with GitHub Actions on AWS EC2.",
    highlights: [
      "Trained regression model served in real time behind a Flask REST API",
      "React front end consuming a versioned prediction endpoint",
      "GitHub Actions pipeline shipping Docker images to AWS EC2 with zero downtime",
    ],
    tech: ["Python", "Flask", "React", "Docker", "AWS EC2", "GitHub Actions"],
    // No public deployment — the Live Demo button is omitted for this card.
    repoUrl: "https://github.com/ramwijesooriya/Home_Price_prediction_MLproject",
    thumbnail: "/thumbnails/house-price-predictor.svg",
    accent: "amber",
  },
];

/* ------------------------------ Certifications ---------------------------- */

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  /** Verification URL. "#" (or omitted) hides the Verify button on that card. */
  link?: string;
  /** Anything /public can serve — replace with the real certificate capture. */
  image: string;
  accent: Accent;
};

export const certifications: Certification[] = [
  {
    title: "DevOps Beginners to Advanced with Projects",
    issuer: "Udemy",
    date: "Sept 8, 2025",
    link: "https://www.udemy.com/certificate/UC-0ef41d90-fd30-4d4d-94ba-09b76e44493a/",
    image: "/certificates/devops.jpg",
    accent: "amber",
  },
  {
    title: "The Complete 2024 Web Development Bootcamp",
    issuer: "Udemy",
    date: "June 30, 2024",
    link: "https://www.udemy.com/certificate/UC-6ed0bdd0-3d08-4cfd-8bcc-93901d844e01/",
    image: "/certificates/web-dev.jpg",
    accent: "cyan",
  },
  {
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "Udemy",
    date: "2024",
    link: "#",
    image: "/certificates/gen-ai.jpg",
    accent: "violet",
  },
];

/* -------------------------------- Experience ------------------------------ */

export type Experience = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    role: "AI/ML Engineer Intern",
    company: "CodeLink International",
    period: "Aug 2025 — Jan 2026",
    location: "Sri Lanka",
    summary:
      "Contributed to AI/ML solutions, integrated application features, and managed APIs and databases across development workflows to deliver reliable software solutions.",
    points: [
      "Contributed to AI/ML solutions across the product development workflow",
      "Integrated application features from prototype through to release",
      "Managed REST APIs and databases powering production services",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker"],
  },
];

/* -------------------------------- Education ------------------------------- */

export const education = [
  {
    degree: "BSc (Hons) in Software Engineering",
    institution: "Sabaragamuwa University of Sri Lanka",
    detail: "Foundation in software architecture, algorithms and applied machine learning.",
  },
] satisfies { degree: string; institution: string; detail: string }[];

/* ---------------------------------- Icons --------------------------------- */

export const sectionIcons = { projects: Boxes } as const;
