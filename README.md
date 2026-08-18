# WorkNest

> Everything your team needs, together.

WorkNest is a modern productivity and workflow management workspace. It brings tasks, projects, notes and team updates into one focused environment — helping you organize work, stay aligned and keep moving.

Built as a **frontend challenge submission** for the Acdyon Technologies Frontend Challenge — Part 2: The Premium Home Page.

---

## Features

- **Premium dark-first landing page** — dark charcoal base with warm violet + electric blue accents
- **Asymmetric hero section** with live WorkNest workspace mockup built entirely in React
- **Interactive product showcase** — full task board, progress panel, and activity feed
- **Live task management demo** — click Complete on any task, watch progress update in real time
- **Four feature cards** with hover animations and violet+blue icon palette
- **Three-step how it works** — horizontal timeline on desktop, vertical on mobile
- **Product principles section** — no fake testimonials or social proof
- **Conceptual pricing preview** — clearly labelled as concept-only
- **Responsive at 390px, 768px, 1024px, and 1440px**
- **Accessible** — semantic HTML, ARIA labels, keyboard navigation, visible focus states
- **Konami code Easter egg** — `↑ ↑ ↓ ↓ ← → ← → B A` → *"You found the nest. 🪺"*
- **Clean component architecture** with reusable data arrays

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI component framework |
| **Vite** | Build tool and dev server |
| **Tailwind CSS v4** | Utility-first styling via `@tailwindcss/vite` |
| **Lucide React** | Icon library |
| **Inter + Manrope** | Typography (Google Fonts) |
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

The optimised output is written to the `dist/` folder.

---

## Preview Production Build

```bash
npm run preview
```

Serves the production build locally at `http://localhost:4173`.

---

## Deployment

### Deploy to Vercel

1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **Add New → Project** and import your repository.
4. Vercel will automatically detect it as a Vite project.
5. Leave the default build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**.

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with mobile hamburger, scroll effects, WorkNest logo
│   ├── Hero.jsx            # Asymmetric hero with badge, headline, and CTAs
│   ├── HeroDashboard.jsx   # Floating workspace mockup in the hero
│   ├── ProductShowcase.jsx # Full-width interactive task board product demo
│   ├── Features.jsx        # Four feature cards with icons and hover effects
│   ├── HowItWorks.jsx      # Three-step timeline (horizontal/vertical)
│   ├── InteractiveDemo.jsx # Live kanban demo with real React state
│   ├── Principles.jsx      # Product philosophy cards
│   ├── Pricing.jsx         # Conceptual pricing preview
│   ├── FinalCTA.jsx        # Bottom conversion section
│   ├── Footer.jsx          # Clean footer with navigation
│   └── EasterEggModal.jsx  # Konami code secret modal
│
├── hooks/
│   └── useEasterEgg.js     # Konami code + logo rapid-click detection
│
├── App.jsx                 # Root component — assembles all sections
├── main.jsx                # React entry point
└── index.css               # Global styles and design system tokens

public/
└── favicon.svg             # Custom WorkNest SVG favicon (connected-grid icon)

index.html                  # HTML entry with SEO meta tags and Google Fonts
vite.config.js              # Vite + Tailwind plugin configuration
README.md                   # This file
DECISIONS.md                # Technical decision log
```

---

## Easter Egg

Enter the Konami code anywhere on the page:

```
↑ ↑ ↓ ↓ ← → ← → B A
```

Or rapidly click the WorkNest logo in the navbar five times within two seconds.

When triggered, the message **"You found the nest. 🪺"** will appear.

---

## Honest Disclaimer

All numbers shown in the product interface (78%, 68%, task counts, dates) are **UI demonstration data only**. They are not customer statistics, company metrics, revenue figures, or performance claims. No fake testimonials, customer names, company logos, or social proof of any kind are used.
