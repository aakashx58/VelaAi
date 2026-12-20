# Vela Ai

A modern EdTech landing page for **Vela Ai**, featuring an emerald-teal visual system, interactive product previews, responsive classroom showcases, a spotlight testimonial carousel, and accessible registration, walkthrough, and pricing dialogs.

<img width="1920" height="1440" alt="shot 1x (1)" src="https://github.com/user-attachments/assets/611151af-ad78-4e80-8a6f-7a72d0233dc3" />

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (`motion/react`)
- **Icons:** Lucide React
- **Typography:** Plus Jakarta Sans & Playfair Display (`next/font/google`)

## Features

- **Responsive Top Bar & Hero:** Single-row navigation, mobile drawer menu, student avatar rating stack, layered emerald-teal light-pillar backdrop, and dual CTAs.
- **Press & Impact Metrics:** Editorial press masthead strip and 4 staggered metric cards with tabular figures.
- **Interactive Core Intelligence Grid:**
  - *Progress Analytics* — clickable/hoverable 7-bar mastery forecast chart.
  - *Personalized Learning Path* — selectable staged progression cards.
  - *AI Tutor Chat* — selectable tutor cards with live preview notes.
  - *Smart Content Generator* — mode switcher (`Speaking`, `Grammar`, `Vocabulary`), prompt cycling, and instant client-side study card preview.
- **Classroom Showcase:** Side-by-side responsive photo cards with graceful image fallbacks.
- **Testimonials & Footer:** Interactive 3-card spotlight carousel and atmospheric emerald-teal footer with validated newsletter subscription.
- **Modals:** Accessible Register, Interactive Walkthrough Demo, Pricing (Monthly / Annual toggle), and notice toast dialogs.
- **Custom Scrollbar:** Styled emerald-teal floating pill WebKit scrollbar with a matching Firefox fallback.

## Project Structure

```text
app/
  globals.css          # Tailwind v4 theme tokens, lighting utilities, and scrollbar styles
  layout.tsx           # Root layout, Google Fonts, and metadata
  page.tsx             # Landing page entry assembling sections and modal state
components/
  SectionKicker.tsx           # Reusable glowing pill section label
  HeroAndMetrics.tsx          # Header, hero, press strip, and staggered metrics
  FeaturesAndShowcase.tsx     # 2x2 interactive feature grid and classroom cards
  TestimonialsAndFooter.tsx   # Spotlight carousel, newsletter form, and footer
  InteractiveModals.tsx       # Register, Demo, Pricing, and Toast dialogs
public/
  images/              # Generated classroom photographs and studio portraits
.vscode/
  launch.json          # VS Code debug configurations
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (optional for local preview):

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server on port 3000 |
| `npm run build` | Builds the production application |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the project |
| `npm run clean` | Cleans Next.js build output |

## Debugging in VS Code

Open the **Run and Debug** panel (`Ctrl+Shift+D` / `Cmd+Shift+D`) and choose from the configurations in `.vscode/launch.json`:

- **Next.js: debug server-side** — Launches `next dev` with the Node.js debugger attached.
- **Next.js: debug client-side** — Launches Chrome pointing to `http://localhost:3000`.
- **Next.js: debug full stack** — Starts the server and opens Chrome with full-stack breakpoints enabled.
