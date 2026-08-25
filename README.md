# 🚀 Asanka Wijesooriya | AI/ML Engineer Portfolio

> A high-performance, interactive developer portfolio showcasing end-to-end AI systems, LLM orchestration, and MLOps deployments.

Welcome to the source code of my personal portfolio! This project is designed to be minimalistic, blazing fast, and highly maintainable, reflecting modern software engineering standards.

🔗 **Live Portfolio:** _[add your deployed link here — e.g. asanka-ai.vercel.app]_

## ⚡ Tech Stack

- **Framework:** Next.js 14 (App Router, React 18, TypeScript)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui-style primitives (`Button`, `Card`, `Badge`) built on CVA
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

## 🧠 Featured AI Systems

1. **TripMate AI** — Multi-Agent AI Travel Planner (LangGraph, Groq, FastAPI, PostgreSQL)
2. **AI ResearchPro** — Generative AI SaaS Platform (RAG, Next.js, Google Gemini, Tavily)
3. **Smart Shop AI Agent** — Autonomous E-commerce Assistant (LangChain, Gemini 2.0 Flash, Pinecone, Redis, Docker)
4. **House Price Predictor** — End-to-End MLOps Platform (Python, Flask, React, AWS EC2, GitHub Actions)

---

## 📂 Data-Driven Architecture (Single Source of Truth)

To ensure high maintainability, the UI components are completely separated from the data.
All projects, skills, and professional experience are centralized in a single configuration file:
👉 `src/data/portfolio.ts`

You **do not need to touch any UI components** to update your portfolio.

---

## 🛠️ How to Manage Projects (Add / Edit / Delete)

Everything related to your projects is stored in the `projects` array inside `src/data/portfolio.ts`.

### 1. How to ADD a new project
To add a new project, simply copy the object structure below and paste it at the end (or beginning) of the `projects` array in `src/data/portfolio.ts`:

```ts
{
  slug: "new-ai-medical-agent",
  title: "New AI Medical Agent",
  subtitle: "Diagnostic AI Assistant",
  description: "Built a diagnostic assistant using Llama 3 and Qdrant vector search.",
  highlights: [
    "Implemented Qdrant vector search for medical records", 
    "Integrated Llama 3 for accurate diagnostics"
  ],
  tech: ["Python", "FastAPI", "Llama 3", "Qdrant"],
  demoUrl: "[https://new-project.demo.com](https://new-project.demo.com)",
  repoUrl: "[https://github.com/ramwijesooriya/new-project](https://github.com/ramwijesooriya/new-project)",
  thumbnail: "/thumbnails/new-ai-medical-agent.svg",
  accent: "cyan", // options: cyan | violet | emerald | amber
}
```

`demoUrl` is optional — leave it out (as Smart Shop AI Agent and House Price Predictor do) and
that card simply renders without a **Live Demo** button.

---

## 🏅 How to Manage Certifications

Certificates live in the `certifications` array in the same `src/data/portfolio.ts`, and are
rendered by an auto-scrolling marquee. Append an object to add one:

```ts
{
  title: "Certified Kubernetes Administrator",
  issuer: "The Linux Foundation",
  date: "March 2026",
  link: "https://www.credly.com/badges/your-badge-id",
  image: "/certificates/cka.jpg",
  accent: "emerald", // options: cyan | violet | emerald | amber
}
```

- Put the certificate screenshot in `public/certificates/` and point `image` at it.
- `link` is optional. Set it to `"#"` or omit it and the **Verify** button is hidden for that card.
- The marquee pauses on hover, and collapses to a static grid under `prefers-reduced-motion`.

> The three images currently in `public/certificates/` are generated placeholders —
> overwrite them with real certificate captures.