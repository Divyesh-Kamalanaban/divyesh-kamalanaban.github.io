# Divyesh K — Material Design 3 Portfolio

**Live:** [divyesh.is-a.dev](https://divyesh.is-a.dev/)  
**Design Authority:** [Google Material Design 3](https://m3.material.io/)  
**Design System Documentation:** [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)

Personal AI engineering and software developer portfolio for Divyesh K, built strictly to the visual, elevation, typography, motion, and interaction principles of **Google Material Design 3 (M3)**.

---

## Architecture & Principles

This website is not merely a collection of Material components—it behaves as a cohesive **Material Design digital product**:

- **Semantic Color Roles:** 100% tokenized using M3 HCT tonal palettes (`primary`, `surface-container-lowest` to `highest`, `on-surface`, `outline`, `tertiary`).
- **Typography Hierarchy:** Powered by variable Google Font `Roboto Flex`, mapping strictly to M3 typescale roles (`display-large`, `headline-medium`, `title-small`, `body-large`, `label-large`).
- **Surface Elevation:** Elevation is communicated through tonal surfaces first, with subtle, contextual shadows.
- **Component Integrity:** Reusable Material 3 components for Buttons, IconButtons, Cards, Chips, Top App Bar, Navigation Bar, Navigation Drawer, Dialog, Bottom Sheet, Lists, and Text Fields.
- **Iconography:** Exclusively powered by **Material Symbols Rounded** with optical size and fill weighting.
- **Adaptive Responsive Layout:** Semantic grids (4-column Compact with bottom Navigation Bar, 8-column Medium, 12-column Expanded).
- **Theme System:** Dynamic Light, Dark, and System preference switcher with smooth tonal transitions.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + React Router 7 |
| **Language** | TypeScript (~5.8) |
| **Build Tool** | Vite 6 |
| **Design System** | Google Material Design 3 (Tokens + Tailwind CSS 4) |
| **Typography** | Roboto Flex & Roboto Mono |
| **Iconography** | Material Symbols Rounded |
| **Hosting** | GitHub Pages (`CNAME: divyesh.is-a.dev`) |
| **Testing/Linting** | `tsc --noEmit` + Vite Production Build |

---

## Directory Structure

```
.
├── public/                 # Static assets, CNAME, 404.html, resume
│   ├── assets/             # Project screenshots and assets
│   ├── 404.html            # GitHub Pages SPA router redirect
│   ├── CNAME               # Custom domain (divyesh.is-a.dev)
│   └── Divyesh_K_Resume.pdf
├── src/
│   ├── app/                # Application shell, routing, and providers
│   │   ├── App.tsx         # Main app shell (TopAppBar, Drawer, NavigationBar)
│   │   ├── routes.tsx      # Route definitions & scroll restoration
│   │   └── providers/      # ThemeProvider (Light / Dark / System)
│   ├── components/
│   │   ├── material/       # Reusable Material Design 3 UI components
│   │   │   ├── Button/
│   │   │   ├── IconButton/
│   │   │   ├── Card/
│   │   │   ├── Chip/
│   │   │   ├── TopAppBar/
│   │   │   ├── NavigationBar/
│   │   │   ├── NavigationDrawer/
│   │   │   ├── Dialog/
│   │   │   ├── BottomSheet/
│   │   │   ├── TextField/
│   │   │   ├── List/
│   │   │   ├── Divider/
│   │   │   ├── Snackbar/
│   │   │   └── ProgressIndicator/
│   │   └── portfolio/      # Product-specific portfolio compositions
│   │       ├── Hero/       # Hero with abstract M3 geometric telemetry
│   │       ├── ProjectCard/# Featured (SleeQC) and secondary cards
│   │       ├── ProjectGrid/# Responsive project catalog grid
│   │       ├── ExperienceList/# Interactive expandable career milestones
│   │       ├── WritingList/# Technical publication cards
│   │       ├── About/      # Large statement and conceptual skill groups
│   │       ├── Contact/    # Contact headline, links & M3 form modal
│   │       └── Footer/     # Minimal Material footer
│   ├── pages/              # Routed pages
│   │   ├── Home/           # Single-page complete flow
│   │   ├── Work/           # All projects with category filtering
│   │   ├── Project/        # Comprehensive project architecture detail
│   │   ├── About/          # Dedicated background and capability page
│   │   ├── Writing/        # Technical publications list
│   │   ├── Article/        # In-depth editorial article layout
│   │   └── Contact/        # Dedicated contact page
│   ├── data/               # Decoupled content models
│   │   ├── projects.ts     # Project details & architectural specs
│   │   ├── experience.ts   # Airbus, NIT Trichy, Circle Communications
│   │   ├── articles.ts     # Technical writing posts
│   │   └── about.ts        # Skills and biographical data
│   ├── styles/             # Design token layer
│   │   ├── tokens.css      # M3 spacing, shape, elevation, state layers
│   │   ├── theme-light.css # M3 light tonal palette
│   │   ├── theme-dark.css  # M3 dark tonal palette
│   │   ├── typography.css  # M3 typescale utility classes
│   │   ├── motion.css      # M3 easings, durations & reduced motion
│   │   └── globals.css     # Tailwind mapping & base styles
│   ├── types.ts            # Core TypeScript interfaces
│   ├── main.tsx            # App bootstrap
│   └── index.css           # Global stylesheet entry
├── DESIGN_SYSTEM.md        # Complete M3 token & component documentation
├── package.json
└── vite.config.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type check
npm run lint

# Build production bundle
npm run build
```

---

## License

MIT © 2026 Divyesh K
