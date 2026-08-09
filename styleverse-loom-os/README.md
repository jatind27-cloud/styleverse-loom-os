# StyleVerse Loom OS

**Enterprise Intelligence & Decision Operating System**

> "A sense-and-respond operating model for a zero-layoff AI transformation."

A high-fidelity, interactive **mockup** built for the PwC Challenge 8th Edition B-school case
competition (StyleVerse Global — enterprise AI transformation). It visually demonstrates the
solution presented in the *StyleVerse Loom* deck during a live 2–3 minute jury walkthrough.

This is a **demonstration artifact, not a production application.** Every figure is static mock
data drawn from the case exhibits and the submission deck. There is no backend, no database, no
API, no authentication and no user management anywhere in the project.

---

## Screens included

| # | Screen | Route | What it demonstrates |
|---|--------|-------|----------------------|
| 0 | Landing | `/` | Animated KPI counters, six red lines, "Enter Operating System" CTA |
| 1 | Executive Dashboard | `/os/dashboard` | CEO command center: KPIs, brand health, interactive operations map, executive alerts, transformation progress, AI adoption |
| 2 | Loom Signal | `/os/signal` | Simulated social / search / trend-feed / weather / store signals, AI opportunity card, **Create Response Cell** flow, 14-week → 6-week launch timeline |
| 3 | Loom Flow | `/os/flow` | Forecast comparison, inventory heatmap, **interactive reorder-ratio slider** with live markdown simulation, AI recommendations by autonomy class |
| 4 | Loom Floor | `/os/floor` | Store-associate device mockup: stock lookup, reserve item, suggested alternative, demand-miss capture, staffing recommendations, productivity gains |
| 5 | Loom Fit | `/os/fit` | Height / weight / fit inputs, live size recommendation, confidence score with a 0.75 gate, return probability, before-vs-after metrics |
| 6 | Loom Academy | `/os/academy` | Animated Sankey-style redeployment flow, the Named-Destination Rule, 21 named roles, learning journeys, redeployment completion tracker |
| 7 | Loom Guard | `/os/guard` | Approval queue with working approve/return interactions, autonomy envelope, DPDP / EU AI Act / ISO 42001 / NIST AI RMF status, audit timeline |
| 8 | Transformation Roadmap | `/os/roadmap` | Interactive M0–M36 timeline: Foundation → Wave 1 Pilot → Wave 1 Scale → Wave 2 → Wave 2 Scale → Transfer, with Build/Operate/Transfer bands |
| 9 | Governance Center | `/os/governance` | Three-tier hybrid CoE structure, RACI matrix, risk register, red-line compliance, 25-KPI dashboard |
| 10 | Financial Impact | `/os/financial` | Revenue and EBITDA waterfall bridges, ₹200 Cr allocation, cash-flow J-curve with break-even at Month 15, scenario table |

### Suggested 3-minute demo path

`/` → **Enter Operating System** → Executive Dashboard (click a region) → Loom Signal
(**Create Response Cell**) → Loom Flow (**drag the reorder slider**) → Loom Fit (**drag height /
weight until confidence drops below 0.75**) → Loom Academy (Sankey) → Loom Guard (approve an
item) → Financial Impact (toggle Revenue / EBITDA bridge).

---

## Technology stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS 3.4** with a PwC-brand design token layer
- **shadcn/ui** conventions — `components.json` is included and the primitives in
  `components/ui/` follow the shadcn API, so `npx shadcn@latest add …` works if you want more
- **Framer Motion** — page transitions, animated counters, staggered reveals
- **Recharts** — line, area, bar, pie and radial charts
- **Lucide** icons
- Fonts: **Inter** + **IBM Plex Sans** (loaded from Google Fonts via `<link>`; no build-time fetch)

Brand palette: Orange `#F26B21` · Deep Charcoal `#2D2D2D` · Slate Gray `#4A4A4A` ·
Light Gray `#F5F5F5` · White `#FFFFFF`.

---

## Local setup

Requires Node.js 18.18+ (Node 20 or 22 recommended).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build   # production build
npm run start   # serve the production build
```

---

## Upload to GitHub

```bash
git init
git add .
git commit -m "StyleVerse Loom OS"
git branch -M main
git remote add origin https://github.com/<your-username>/styleverse-loom-os.git
git push -u origin main
```

`node_modules/` and `.next/` are already excluded by `.gitignore` — do not commit them.

---

## Deploy to Vercel

1. Go to <https://vercel.com/new>.
2. **Import Git Repository** and select `styleverse-loom-os`.
3. Vercel auto-detects Next.js. Leave every field at its default.
4. Click **Deploy**.

That's it — the build takes roughly a minute and the site is live.

You can also deploy without GitHub:

```bash
npm i -g vercel
vercel
```

### Build settings

| Setting | Value |
|---|---|
| Framework preset | Next.js |
| Install command | `npm install` |
| Build command | `next build` (or `npm run build`) |
| Output directory | `.next` |
| Node version | 20.x or 22.x |
| Root directory | `./` |

### Environment variables

**None. Zero. Not one.**

There are no API keys, no secrets, no database URLs and no external paid services. If Vercel asks
you to add an environment variable, skip that step — the project will not read any.

---

## Project structure

```
styleverse-loom-os/
├── app/
│   ├── globals.css              # Tailwind layers + PwC design tokens
│   ├── layout.tsx               # Root layout, fonts, metadata
│   ├── icon.svg                 # Favicon
│   ├── page.tsx                 # Landing / hero experience
│   └── os/
│       ├── layout.tsx           # Sidebar + topbar shell, page transitions
│       ├── page.tsx             # Redirect to the dashboard
│       ├── dashboard/           # Executive Dashboard
│       ├── signal/              # Loom Signal
│       ├── flow/                # Loom Flow
│       ├── floor/               # Loom Floor
│       ├── fit/                 # Loom Fit
│       ├── academy/             # Loom Academy
│       ├── guard/               # Loom Guard
│       ├── roadmap/             # Transformation Roadmap
│       ├── governance/          # Governance Center
│       └── financial/           # Financial Impact
├── components/
│   ├── ui/                      # shadcn-style primitives
│   ├── counter.tsx              # Animated KPI counter
│   ├── logo.tsx                 # Loom mark, wordmark, "Built with PwC" tag
│   ├── shell.tsx                # Sidebar, topbar, page header, transitions
│   └── stat.tsx                 # Stat cards, panels, metrics
├── data/
│   └── loom.ts                  # All mock data in one file
├── lib/
│   └── utils.ts                 # cn(), currency and percentage formatters
├── public/
├── components.json              # shadcn/ui configuration
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

All demo data lives in **`data/loom.ts`** — edit that single file to change any number shown
anywhere in the application.

---

## Presentation notes

- Best viewed at **1440×900 or wider**. The sidebar collapses below the `lg` breakpoint, so use a
  laptop or external display rather than a phone for the jury walkthrough.
- Zoom the browser to 90% if you want more of each dashboard on screen at once.
- Loom Guard and Loom Signal have **Reset demo** controls so you can run the same walkthrough
  twice without reloading.
- Every screen carries a footnote citing the exhibit or assumption behind its numbers, and states
  plainly that the data is simulated.

---

## Data provenance

Figures derive from the PwC Challenge 8th Edition case study (Exhibits 1–5) and the *StyleVerse
Loom* submission deck, including its assumption register (A-01) and derived exhibits (A-02 to
A-15). Headline claims: revenue ₹5,600 → ₹6,440 Cr (+15%); EBITDA 9.5% → 12.9% (₹532 → ₹833 Cr);
39.4% of routine work automated against a 40% ceiling; 6,058 FTE-equivalents redeployed into 21
named roles with zero layoffs; ₹200 Cr FY25 investment; cumulative cash break-even at Month 15.

Built for an academic case competition. StyleVerse Global is a fictional company. Not affiliated
with, endorsed by, or a product of PwC.
