# OSSAfrica Website

The official website for [OSSAfrica](https://ossafrica.com) — a community dedicated to growing open source culture across Africa.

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
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8000/api/v1` |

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
src/
├── components/
│   ├── layout/       # Header, Footer, MainLayout
│   ├── primitives/   # Container, OSSButton
│   ├── shared/       # PageHeader
│   └── ui/           # Button, Carousel
├── hooks/            # usePartners, useProjects
├── lib/              # fetchJson utility, cn helper
├── routes/           # File-based pages and route sections
└── styles/           # Global styles and design tokens
```

## Backend

The frontend connects to the [ossafrica-website-backend](https://github.com/OSSAfrica/ossafrica-website-backend) Django REST API. Run the backend locally and set `VITE_API_BASE_URL` accordingly.

## Contributing

We welcome contributions. Please read our contribution guidelines before opening a pull request.

All commits must be signed off to certify the [Developer Certificate of Origin](./DCO.md):

```bash
git commit -s -m "your message"
```
