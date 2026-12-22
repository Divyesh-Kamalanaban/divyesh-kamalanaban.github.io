# Portfolio rewrite

This branch replaces the active portfolio pages with a clean, understated visual system combining Linear-like editorial spacing and restrained typography with Material 3 surfaces, focus states and adaptable color.

## Changes
- Landing page, portfolio catalog, project details and contact page rewritten.
- Responsive header, keyboard-accessible navigation, light/dark theme.
- Existing project content, resume, experience and profile links retained.
- Removed the old contact form's false "message sent" confirmation. Contact now uses a working mailto link.
- Removed unused decorative components and legacy styles; project content stays data-driven.
- Domain-driven component names, with small, single-purpose functions.

## Verification
- `npm ci`
- `npm run lint` (structure and TypeScript checks)
- `npm run build` (same checks, plus Vite production build)

The structure script verifies every source TS/TSX/CSS/JSON file is at most 500 lines, and every TypeScript function-like node is at most 100 lines. It exits nonzero on violations.

This is a substantial redesign. Test menu behavior, mobile layouts, route navigation, project filters, outgoing links, and GitHub Pages deep links in the preview before merging.
