# StudyForge Architecture & Technical Design

This document details the architectural layout, data flow, component patterns, and rendering pipeline of the **StudyForge** web application.

---

## 1. High-Level Architecture

StudyForge is structured as a full-stack, server-rendered single-page application built on **TanStack Start** and **Vite**, with **Nitro** serving as the universal deployment engine targeting Cloudflare Pages/Workers.

```
┌────────────────────────────────────────────────────────┐
│                   Client Browser                       │
│  - Plus Jakarta Sans & Caveat handwritten typography   │
│  - Interactive Subject Previewer                       │
│  - Ruled Note Canvas & Modal Previews                  │
│  - Responsive Navigation & Safe-Area Sticky Controls   │
└──────────────────────────▲─────────────────────────────┘
                           │ Hydration & Interactions
┌──────────────────────────▼─────────────────────────────┐
│                 TanStack Start Engine                  │
│  - File-system router (`src/routes/__root.tsx`)        │
│  - SSR Error Boundaries & Error Reporting              │
│  - Centralized Content Layer (`src/data/studyforge.ts`)│
└──────────────────────────▲─────────────────────────────┘
                           │ Compilation
┌──────────────────────────▼─────────────────────────────┐
│             Nitro & Vite Build Pipeline                │
│  - `@tailwindcss/vite` (v4 inline theme & OKLCH)       │
│  - `cloudflare-module` preset                          │
│  - Output: `.output/public` & `.output/server`         │
└────────────────────────────────────────────────────────┘
```

---

## 2. Rendering Pipeline & Hydration

1. **Server-Side Render (SSR)**: When a student requests `https://domain/` or `localhost`, TanStack Start compiles the static and dynamic route tree on the server (`src/server.ts` & `src/routes/index.tsx`), producing complete HTML that includes initial styles, SEO meta tags, and structured accessibility markup.
2. **Hydration**: The client bundle mounts onto the root DOM (`src/start.ts`), activating client-side event listeners (subject switcher in Hero, modal dialogs in DemoNotes, responsive mobile drawer in Navbar, and collapsible accordions in FAQ).
3. **Scroll Restoration**: TanStack Start handles scroll restoration and hash scroll targeting (e.g., `#demo-notes`, `#subjects`, `#pricing`).

---

## 3. Data Architecture (`src/data/studyforge.ts`)

To ensure clean separation of concerns and effortless updates without touching UI markup, all content is decoupled into strongly-typed configurations:

- **`BRAND`**: Brand name, parent brand (`AURA_FORGE`), tagline, and curriculum focus statements.
- **`WHATSAPP_NUMBER`**: Single source of truth for the recipient phone number (`917869461895`).
- **`whatsappLink` / `whatsappMessageLink`**: URL generators that encode prefilled messages tailored to each conversion touchpoint.
- **`SEMESTERS` & `Subject`**: Academic subjects organized with course codes, units, and availability statuses (`Demo Available`, `Available`, `Coming Soon`, `Request`).
- **`DEMO_NOTES` & `RGPV_DEMO_NOTES`**: Featured sample units with key takeaways, formulas, and visual accent tokens.
- **`FIRST_YEAR_PLANS` & `PROGRAMMING_PLANS`**: Commercial pricing tiers with feature points, regular prices, and launch discounts.
- **`FAQS`**: Pre-vetted student questions and answers.

---

## 4. Design System & CSS Architecture (`src/styles.css`)

The project uses **Tailwind CSS v4** with OKLCH semantic tokens:

- **Color Tokens**:
  - `--primary`: Scholarly indigo (`oklch(0.44 0.18 288)`) replacing generic oversaturated AI purple.
  - `--background`: Clean collegiate warm-white (`oklch(0.99 0.002 280)`).
  - `--whatsapp`: Official high-contrast green (`oklch(0.60 0.17 146)`).
  - `--ink`: Deep midnight slate (`oklch(0.15 0.02 285)`) for high-contrast emphasis cards.
- **Surface Elevation**: Subtle physical drop shadows (`--shadow-soft`, `--shadow-card`) calibrated without artificial neon halos.
- **Ruled Paper Simulation**: Custom utility `.ruled-paper` rendering realistic notebook horizontal ruling lines and a red vertical margin line.

---

## 5. Conversion & Lead Generation Funnel

StudyForge is specifically designed with a zero-friction lead capture mechanism:

```
[Student Visits Site]
       │
       ▼
[Examines Interactive Note Preview in Hero or Demo Notes]
       │
       ▼
[Clicks "Get Free Demo" or "Request Notes"]
       │
       ▼
[Prefilled WhatsApp Intent Created with Subject & Unit]
       │
       ▼
[Direct Peer-to-Peer Delivery via WhatsApp]
```

This model maximizes conversion among college juniors who already rely on WhatsApp as their primary academic and communication tool.
