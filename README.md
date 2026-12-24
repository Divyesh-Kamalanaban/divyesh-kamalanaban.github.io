# Divyesh K — Portfolio

A personal portfolio for AI, software, research, and open-source projects.

## Development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

The portfolio uses React, TypeScript, and Vite. Source files are limited to 500 lines and TypeScript functions to 100 lines. Both lint and build enforce these limits.

- `src/pages`: Home, project listing, project details, and contact.
- `src/components/portfolio`: Shared portfolio components.
- `src/data`: Project, experience, certification, and contact content.
- `src/styles/portfolio.css`: Theme, layouts, and responsive styles.
- `public/assets`: Images and organization logos; see [logo sources](public/assets/logos/SOURCES.md).

GitHub Actions validates pull requests. Merging to `main` triggers the GitHub Pages deployment.
