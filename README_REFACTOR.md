# Portfolio rewrite

The active portfolio includes responsive home, project listing, project detail, and contact pages. It uses a restrained interface with a sky-blue-to-white light theme, an optional dark theme, and local organization logos.

## Verification

- `npm ci`
- `npm run lint`
- `npm run build`

The structure script checks source files for the 500-line limit and TypeScript functions for the 100-line limit. GitHub Actions runs both checks on pull requests before deployment.

Review mobile navigation, project filtering, email copying, logo loading, and deep links after deployment.
