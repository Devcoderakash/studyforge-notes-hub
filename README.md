# StudyForge — Notes Hub & Academic Resource Platform

> Simple Notes. Smart Guidance. Built by students, for students.  
> An academic notes discovery and lead-generation portal designed specifically for university juniors (focused on SISTec / RGPV CSE curriculum) and programming learners.

---

## 1. Project Overview

**StudyForge** (an **AURA_FORGE** initiative) is a high-performance web platform that bridges the gap between chaotic university syllabi and student exam preparation. Instead of forcing students to dig through 500-page unorganized PDFs and dead WhatsApp groups, StudyForge provides clear, handwritten, unit-by-unit study notes, exam-oriented derivations, solved numericals, and concise programming guides.

The web application functions as an interactive preview and lead-generation engine that connects students directly to peer academic assistance via WhatsApp.

---

## 2. Problems Solved

- **Scattered & Random PDFs**: Replaces hundreds of fragmented, unvetted lecture slides with cohesive, syllabus-mapped handwritten summaries.
- **Overly Theoretical Language**: Translates textbook jargon into intuitive, student-friendly explanations with memory aids.
- **Exam Priority Blind spots**: Pinpoints repeating university exam questions (PYQs), formulas, and step-by-step circuit/mechanism derivations.
- **Frictionless Access**: No user registration, password setup, or multi-step form hurdles. Students preview sample notes online and request free Unit 1 demo PDFs directly through WhatsApp.

---

## 3. Key Features

- **Interactive Note Desk Showcase**: Desktop & mobile interactive subject switcher (DBMS, C++, Chemistry, Python) that previews realistic ruled-notebook pages with handwriting aesthetics, margins, formulas, and diagrams.
- **RGPV 1st-Year Subject Directory**: Complete catalog for core first-year subjects (Chemistry BT-101, Physics BT-201, BEEE BT-104, BME BT-203, BCEM BT-204, BCE BT-205, English BT-103) with unit breakdowns and instant demo triggers.
- **In-Depth Quality Modal**: High-fidelity modal preview allowing students to inspect handwriting clarity, diagram styling, and key topic outlines before requesting.
- **Transparent Student Pricing**: Clear tiers for individual units (₹29 launch price), complete 5-unit subjects (₹149), and full first-year packages (₹399).
- **Developer Series**: Concise, output-oriented programming notes (Python, C++ OOP, Web Development) with runnable snippets and viva cheat sheets.
- **Custom Study Requests**: On-demand note creation for 2nd/3rd/4th-year engineering branches, custom syllabi, and specialized technologies (AI/ML, Cloud, Cyber Security).
- **Adaptive Mobile UX**: Touch-optimized swipeable note cards, responsive navigation drawer, and safe-area aware sticky WhatsApp floating button.

---

## 4. Technology Stack

| Layer                       | Technology                                                                     |
| --------------------------- | ------------------------------------------------------------------------------ |
| **Framework**               | [TanStack Start](https://tanstack.com/start) (Full-stack React with SSR)       |
| **Routing**                 | [TanStack Router](https://tanstack.com/router) with type-safe route generation |
| **Server / Runtime**        | [Nitro](https://nitro.unjs.io/) (configured with `cloudflare-module` preset)   |
| **Bundler & Tooling**       | [Vite v8](https://vitejs.dev/) with Bun runtime                                |
| **Styling & Design System** | [Tailwind CSS v4](https://tailwindcss.com/) with OKLCH semantic tokens         |
| **Icons & UI Primitives**   | [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/)     |
| **Typography**              | Plus Jakarta Sans (UI) & Caveat (Handwritten note simulation)                  |
| **Quality & Formatting**    | ESLint v9, Prettier                                                            |

---

## 5. Project Folder Structure

```
studyforge-notes-hub/
├── .output/                 # Nitro/Vite production build output
├── public/                  # Static assets (favicon.svg, robots.txt)
├── src/
│   ├── assets/              # Document asset references & scans
│   ├── components/
│   │   ├── studyforge/      # Core StudyForge domain components
│   │   │   ├── DemoNotes.tsx       # RGPV sample notes showcase & preview modal
│   │   │   ├── Faq.tsx             # Collapsible student questions
│   │   │   ├── FinalCta.tsx        # High-impact closing call-to-action
│   │   │   ├── Footer.tsx          # Site footer & navigation
│   │   │   ├── Hero.tsx            # Main hero with interactive notebook switcher
│   │   │   ├── HowItWorks.tsx      # 3-step workflow breakdown
│   │   │   ├── Logo.tsx            # Collegiate brand emblem & typography
│   │   │   ├── Navbar.tsx          # Responsive sticky navigation bar
│   │   │   ├── NotePreview.tsx     # Ruled-paper note canvas renderer
│   │   │   ├── Pricing.tsx         # Semester packages & custom request banner
│   │   │   ├── Problem.tsx         # The semester study scramble comparison
│   │   │   ├── Programming.tsx     # Developer & coding notes series
│   │   │   ├── RequestAnything.tsx # Custom syllabus request section
│   │   │   ├── Reveal.tsx          # Viewport scroll animation wrapper
│   │   │   ├── Solution.tsx        # 6 core methodology pillars
│   │   │   ├── StatusBadge.tsx     # High-contrast availability chips
│   │   │   ├── Subjects.tsx        # Course catalog & B.Tech year journey
│   │   │   ├── Trust.tsx           # Student-first standards & commitments
│   │   │   ├── WhatsAppCta.tsx     # Type-safe prefilled WhatsApp link generator
│   │   │   └── WhatsAppFloat.tsx   # Floating desktop badge & sticky mobile bar
│   │   └── ui/              # Reusable Radix UI component library (accordion, dialog, etc.)
│   ├── data/
│   │   └── studyforge.ts    # Centralized data model: brand, subjects, plans, FAQs
│   ├── hooks/               # Custom React hooks (e.g., use-mobile)
│   ├── lib/                 # Utility functions (cn class merging, error reporting)
│   ├── routes/
│   │   ├── __root.tsx       # Root layout, HTML shell, font links, error boundary
│   │   └── index.tsx        # Homepage route definition & SEO meta tags
│   ├── routeTree.gen.ts     # Auto-generated TanStack route tree
│   ├── router.tsx           # Router instance creation
│   ├── server.ts            # Server entry wrapper
│   ├── start.ts             # TanStack Start bootstrap
│   └── styles.css           # Tailwind v4 theme, OKLCH palette, paper rulings
├── AGENTS.md                # Agent rules & Lovable git history guidelines
├── bun.lock                 # Bun dependency lockfile
├── bunfig.toml              # Bun configuration & supply-chain settings
├── components.json          # Shadcn component configuration
├── eslint.config.js         # ESLint configuration
├── package.json             # Project dependencies and script declarations
├── tsconfig.json            # TypeScript compiler configuration
└── vite.config.ts           # Vite + TanStack Start configuration
```

---

## 6. Prerequisites & Installation

### Prerequisites

- **Node.js**: v20 or higher, or **Bun**: v1.1+ (recommended for fastest local execution)

### Installation

Clone the repository and install dependencies:

```bash
# Using bun (recommended)
bun install

# Or using npm
npm install
```

---

## 7. Local Development

Start the local development server:

```bash
# Using bun
bun run dev

# Or using npm
npm run dev
```

The application will start with Vite HMR and TanStack Start SSR enabled. If port `8080` is occupied, Vite will automatically increment to port `8081` (e.g. `http://localhost:8081/`).

---

## 8. Available Scripts

| Command             | Action                                                       |
| ------------------- | ------------------------------------------------------------ |
| `bun run dev`       | Starts the Vite development server with SSR                  |
| `bun run build`     | Compiles client and SSR bundles with Nitro Cloudflare preset |
| `bun run build:dev` | Compiles with development mode enabled                       |
| `bun run preview`   | Previews the compiled production bundle locally              |
| `bun run lint`      | Runs ESLint checks across all TypeScript and React files     |
| `bun run format`    | Formats all files according to `.prettierrc` specifications  |

---

## 9. Environment Configuration

The application operates as a client-first, server-rendered static/edge web hub and does not require complex database credentials for development.

When connecting external services (e.g., analytics or error tracking), define variables in a `.env.local` file:

```env
# Example environment variables (do not commit real secrets)
VITE_APP_TITLE="StudyForge"
VITE_CONTACT_WHATSAPP="917869461895"
```

All public configuration (WhatsApp phone number, syllabus catalog, pricing plans, and FAQs) is cleanly decoupled and centrally managed in [`src/data/studyforge.ts`](src/data/studyforge.ts).

---

## 10. Deployment

The project is built using Nitro with the `cloudflare-module` preset.

To build and deploy to Cloudflare Pages or Cloudflare Workers:

```bash
# 1. Generate the production build
bun run build

# 2. Deploy using Wrangler or Nitro
npx wrangler pages deploy .output/public
```

---

## 11. Design & UI/UX Principles

- **Authentic Student Feel**: Rather than relying on generic AI SaaS gradients and glowing floating orbs, the design uses a scholarly indigo palette, clean physical drop shadows, and authentic ruled-notebook paper styling.
- **Legible Typography**: Built on Plus Jakarta Sans with crisp hierarchical contrast and Caveat cursive accents for handwritten callouts.
- **Friction-Free Funnel**: Every subject, unit, and pricing card triggers a tailored prefilled WhatsApp message with the exact subject and requirement already filled in.
- **Accessibility & Motion**: Adheres to `prefers-reduced-motion` settings and maintains WCAG-compliant text contrast ratios across all cards and status badges.
