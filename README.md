# WorkNest

> Everything your team needs, together.

WorkNest is a modern productivity and workflow management workspace. It brings tasks, projects, priorities, and deadlines into one focused environment — helping teams organize work, stay aligned, and keep moving forward with visible progress.

Built as a **frontend challenge submission** for the Acdyon Technologies Frontend Challenge — Part 2: The Premium Home Page.

---

## Features

- **Editorial Dark-First Design** — Deep obsidian palette with refined iris accent (`#5e56e8`) and low-contrast borders.
- **Asymmetric Hero Section** — Clear value proposition, dual CTAs ("Start Planning", "See How It Works"), and integrated live workspace mini-preview.
- **Product Preview** — Connected 3-column application interface showcasing sidebar navigation, active project focus tracks, and activity feed.
- **Compact Feature Cards** — Four core capability cards with inline icon-heading rows and structured capability checkpoints.
- **Interactive Live Product Sandbox** — Fully functional React task management demo where clicking "Complete Task" dynamically advances milestones (40% → 60% → 80% → 100%) with a working reset control.
- **Smooth Micro-Interaction** — Pure CSS width transition on the sandbox progress bar upon task completion.
- **Our Approach (Philosophy)** — Three core principles connected by clean visual lines with inline icons.
- **How It Works** — Alternating three-step vertical workflow journey illustrating the path from scattered tasks to clear progress.
- **Work Momentum Final CTA** — Compact closing panel featuring a 4-stage momentum progression (`Plan` → `Prioritize` → `Execute` → `Progress`) and task status strip.
- **Structured Footer** — 3 organized navigation columns with internal smooth-scrolling anchors and copyright bar.
- **Fully Responsive** — Thoroughly tested and verified at both **390px (Mobile)** and **1440px (Desktop)** with 0 horizontal overflow.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI component framework |
| **Vite** | Fast build tool and development server |
| **Tailwind CSS v4** | Utility-first styling via `@tailwindcss/vite` |
| **Lucide React** | Icon library |
| **React Hooks** | State management (`useState`, `useEffect`, `useRef`) |

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Production Build

```bash
npm run build
```

The optimized production output is written to the `dist/` folder.

---

## Deployment (Netlify)

### Deploy via Netlify Dashboard

1. Push your repository to GitHub: `https://github.com/Ksingh0023/WorkNest-`
2. Go to [netlify.com](https://www.netlify.com) and log in.
3. Click **Add new site → Import an existing project**.
4. Select **GitHub** and authorize access to your `WorkNest-` repository.
5. Configure the build settings (Netlify will auto-detect Vite):
   - **Build Command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Deploy site**.

### Deploy via Netlify CLI (Optional)

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Responsive navigation with mobile menu and smooth anchor links
│   ├── Hero.jsx                # Asymmetric hero with value proposition, CTAs, and live mini preview
│   ├── ProductPreview.jsx      # Connected 3-column application shell (Sidebar, Workspace, Activity)
│   ├── Features.jsx            # Four compact capability cards with inline icons and checklist points
│   ├── LiveProductSandbox.jsx  # Interactive task sandbox with dynamic React state and progress animation
│   ├── Philosophy.jsx          # Three core principles with inline icons and connected visual lines
│   ├── HowItWorks.jsx          # Three-step alternating product journey with mini UI previews
│   ├── FinalCTA.jsx            # Compact closing panel with work momentum sequence and task strip
│   ├── Footer.jsx              # Structured footer with 3 navigation groups and legal bar
│   └── EasterEgg.jsx           # Isolated keyboard listener for the secret W-O-R-K sequence
├── App.jsx                     # Root application container assembling all sections with dividers
├── main.jsx                    # React 19 entry point
└── index.css                   # Tailwind v4 configuration and global design tokens

public/
├── favicon.svg                 # Custom WorkNest SVG favicon
└── icons.svg                   # SVG assets

index.html                      # HTML entry with SEO metadata and Google Fonts
vite.config.js                  # Vite + Tailwind plugin configuration
DECISIONS.md                    # Technical decisions and challenge reflection log
README.md                       # Project overview and documentation
```

---

## Easter Egg

Type:

`W → O → R → K`

(or lowercase `w-o-r-k`) anywhere on the homepage to reveal the hidden WorkNest notification:

> *"Quiet mode unlocked ☕ — Nice catch. Now get back to work."*

The notification automatically fades away after 3 seconds and ignores keystrokes inside form inputs.

---

## Honest Disclaimer

All numbers, metrics, and tasks shown in the product interface (e.g., milestone counts, percentages, project deadlines) are **UI demonstration data only**. They are not real customer statistics, company metrics, revenue figures, or performance claims.

WorkNest is a fictional product, so no fake testimonials, fake user counts, fake ratings, or fake partner company logos are used.
