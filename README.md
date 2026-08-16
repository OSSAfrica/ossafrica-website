# OSSAfrica Website

The official website for [OSSAfrica](https://ossafrica.org) — a community dedicated to growing open source culture across Africa.

## Tech Stack

- **Framework** — [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build tool** — [Vite](https://vitejs.dev/)
- **Routing** — [TanStack Router](https://tanstack.com/router) (file-based)
- **Data fetching** — [TanStack Query](https://tanstack.com/query)
- **Styling** — [Tailwind CSS v4](https://tailwindcss.com/)
- **Linting & formatting** — [Biome](https://biomejs.dev/)
- **Testing** — [Vitest](https://vitest.dev/)

## Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+

## Getting Started

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Start the development server
pnpm dev
```

The app will be available at `http://localhost:5173`.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL (partners) | `http://localhost:8000/api/v1` |
| `VITE_GITHUB_TOKEN` | No-scope classic PAT for the local dev fallback (raises GitHub API limit from 60 to 5,000 req/hr). Not used in production. | — |

## Projects Data

Projects are served by a Cloudflare Pages Function ([functions/api/projects.ts](functions/api/projects.ts)) at `/api/projects`. It fetches the [OSSAfrica](https://github.com/OSSAfrica) org repos plus [src/data/external-projects.json](src/data/external-projects.json) (repos the community contributes to outside the org), and caches the combined result in Cloudflare KV for 6 hours. The frontend calls `/api/projects` and falls back to assembling directly from GitHub in local dev (when no Pages Function is running).

> GitHub's unauthenticated API is limited to 60 requests/hour per IP. Set `VITE_GITHUB_TOKEN` in your `.env` for local dev, and the `GITHUB_TOKEN` secret in production, so you stay under the 5,000/hour limit.

### One-time Cloudflare setup

1. Set the `GITHUB_TOKEN` secret so the function stays under GitHub's rate limit:

   ```bash
   wrangler pages secret put GITHUB_TOKEN
   ```

2. Enable KV caching (optional — the function works without it):

   ```bash
   wrangler kv namespace create PROJECTS_KV
   ```

   Then uncomment the `[[kv_namespaces]]` block in [wrangler.toml](wrangler.toml) and paste the namespace ID into `id`/`preview_id`.

3. Test locally with the function and KV binding:

   ```bash
   pnpm build && npx wrangler pages dev dist
   ```

To force a refresh, delete the cached key: `wrangler kv key delete --binding=PROJECTS_KV projects`.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build locally |
| `pnpm test` | Run unit tests |
| `pnpm lint` | Lint with Biome |
| `pnpm format` | Format with Biome |
| `pnpm check` | Lint + format check |

## Project Structure

```
functions/           # Cloudflare Pages Functions (/api/projects)
src/
├── components/
│   ├── layout/       # Header, Footer, MainLayout
│   ├── primitives/   # Container, OSSButton
│   ├── shared/       # PageHeader
│   └── ui/           # Button, Carousel
├── hooks/            # usePartners, useProjects
├── lib/              # fetchJson, github/projects helpers, cn
├── routes/           # File-based pages and route sections
└── styles/           # Global styles and design tokens
```

## Backend

The frontend connects to the [ossafrica-website-backend](https://github.com/OSSAfrica/ossafrica-website-backend) Django REST API for partners content. Run the backend locally and set `VITE_API_BASE_URL` accordingly.

## Contributing

We welcome contributions. Please read our contribution guidelines before opening a pull request.

All commits must be signed off to certify the [Developer Certificate of Origin](./DCO.md):

```bash
git commit -s -m "your message"
```
