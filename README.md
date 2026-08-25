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

## 📂 Data-Driven Architecture

To ensure high maintainability, the UI components are completely separated from the data.
All projects, skills, and professional experience are centralized in a single configuration file
(`src/data/portfolio.ts`). Adding a new project is as simple as appending a new object to the
array — no UI code changes required.

```
src/
├── app/
│   ├── layout.tsx          # Fonts, SEO metadata, dark theme shell
│   ├── page.tsx            # Section composition — the whole single page
│   └── globals.css         # Design tokens + utilities (grid, gradients, masks)
├── components/
│   ├── sections/           # hero · about · skills · projects · experience · contact
│   ├── ui/                 # button · card · badge
│   ├── icons/x-icon.tsx    # X wordmark, Lucide-compatible prop surface
│   ├── navbar.tsx          # Sticky nav with scroll-spy + mobile sheet
│   ├── footer.tsx
│   ├── reveal.tsx          # Scroll-reveal wrapper (respects reduced motion)
│   └── contact-form.tsx    # Composes a pre-filled mailto draft — no backend
├── data/
│   └── portfolio.ts        # ◀ SINGLE SOURCE OF TRUTH
└── lib/
    ├── utils.ts            # cn() class merger
    └── accents.ts          # Accent key → literal Tailwind classes
```

### Adding a new project

Append one object to the `projects` array in `src/data/portfolio.ts`:

```ts
{
  slug: "my-new-system",
  title: "My New System",
  subtitle: "What it is in five words",
  description: "The architectural summary that appears on the card.",
  highlights: ["Bullet one", "Bullet two", "Bullet three"],
  tech: ["FastAPI", "Qdrant", "Docker"],
  demoUrl: "https://…",
  repoUrl: "https://github.com/…",
  thumbnail: "/thumbnails/my-new-system.svg",
  accent: "cyan", // cyan | violet | emerald | amber
}
```

The card renders automatically. The same pattern applies to `skillCategories`,
`experiences`, `education`, `socials` and `navItems`.

## ✅ Before you deploy

Everything below lives in `src/data/portfolio.ts` and is marked with a `TODO(asanka)` comment:

1. **Project links** — fill in `demoUrl` / `repoUrl` for each project. Any link left as an empty
   string renders as an inert placeholder button instead of a dead link.
2. **CV** — drop `Asanka_Wijesooriya_AI_Engineer_Resume.pdf` into `public/` so the
   "Download CV" buttons resolve.
3. **Profile photo** — `public/profile.jpg` currently holds a generated placeholder silhouette.
   Overwrite it with a real square portrait (≥800×800 works well); no code change needed.
4. **Canonical URL** — update `site.url` once the domain is live (drives OG/Twitter metadata).

Social links are live: GitHub, LinkedIn and X are defined once in the `socials` array and render
in the navbar, hero, contact section and footer.

## 🖼️ Project thumbnails

The cards ship with generated SVG gradient placeholders in `public/thumbnails`:

```bash
node scripts/generate-thumbnails.mjs
```

To use a real screenshot, drop the image into `public/thumbnails` and point the project's
`thumbnail` field at it — `next/image` handles the rest, no component change needed.

## 🛠️ Run locally

```bash
git clone https://github.com/your-username/ai-engineer-portfolio.git
cd ai-engineer-portfolio
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build + type check
npm run start    # serve the production build
```

## ▲ Deploy to Vercel

```bash
npm i -g vercel
vercel           # preview deployment
vercel --prod    # production deployment
```

No environment variables are required — the site is fully static and the contact form composes a
`mailto:` draft client-side.

## ♿ Accessibility & performance notes

- Fully keyboard navigable, with a skip-to-content link and visible focus rings.
- All motion is disabled under `prefers-reduced-motion`.
- Statically prerendered (`○ Static`) — no client data fetching on first paint.
- `next/font` self-hosts Inter, so there is no render-blocking font request.

## 📄 License

MIT — see [LICENSE](./LICENSE).
