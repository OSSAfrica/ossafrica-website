# OSSAfrica Website

The official website for [OSSAfrica](https://ossafrica.org) - a community dedicated to growing open source culture across Africa.

## Tech Stack

- **Framework** - [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build tool** - [Vite](https://vitejs.dev/)
- **Routing** - [TanStack Router](https://tanstack.com/router) (file-based)
- **Data fetching** - [TanStack Query](https://tanstack.com/query)
- **Styling** - [Tailwind CSS v4](https://tailwindcss.com/)
- **Linting & formatting** - [Biome](https://biomejs.dev/)
- **Testing** - [Vitest](https://vitest.dev/)

## Prerequisites

- [Node.js](https://nodejs.org/) 24.22.1+ (24.x LTS; security-patched minimum)
- [pnpm](https://pnpm.io/) 9+

## Getting Started

```bash
# Select the project Node.js version (with nvm)
nvm install
nvm use

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Start the development server
pnpm dev
```

The app will be available at `http://localhost:3000`.

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Required. The OSSAfrica API, read at build time for events | `https://ossafrica.org/api/v1` |
| `VITE_VOLUNTEER_APPLICATIONS_OPEN` | Shows or hides the application form at build time. Only the exact value `true` opens it. | `false` |
| `VITE_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile key for the volunteer form. Empty turns the spam check off. | `1x00000000000000000000AA` (test key) |
| `GITHUB_TOKEN` | Optional for a manual project refresh; used only by the Node script, never exposed to the browser. Ordinary CI builds do not fetch GitHub data. | - |

Production builds require a public HTTPS API URL and reject missing values and
loopback addresses. Set the GitHub Actions secret `VITE_API_BASE_URL` to the URL
itself (not a `VITE_API_BASE_URL=...` assignment). It is read when the site is
built, so changing a Pages runtime variable alone has no effect.
For local development, set `http://localhost:8787/api/v1` in `.env` (the API's
`pnpm dev`).

To control volunteer applications in production, set the GitHub Actions
repository variable `VITE_VOLUNTEER_APPLICATIONS_OPEN` to `true` or `false`.
Then run **Main Workflow** from the `main` branch in GitHub Actions to rebuild
and deploy the selected value. Local `.env` changes take effect on the next
Vite build.

## Partners

Partners are listed in [`src/data/partners.ts`](src/data/partners.ts), in display order. To add one:

1. Save the logo in `src/assets/partners/`, named after the partner in kebab-case (e.g. `open-source-initiative.svg`). SVG or a transparent PNG works best.
2. Import it in `partners.ts` and add an entry with the partner's name and https link.
3. Run `pnpm test`; it checks every entry is complete.

Up to six partners show as a row; from seven they scroll in a carousel.

## Volunteer Applications

Roles and the contact email are in [`src/data/volunteer.ts`](src/data/volunteer.ts). Application visibility is controlled by `VITE_VOLUNTEER_APPLICATIONS_OPEN` at build time.

The form at `/volunteer/apply` posts to a Cloudflare Pages Function, [`functions/api/volunteer.ts`](functions/api/volunteer.ts). It checks the answers and passes them to a Google Apps Script web app, which adds a row to the Sheet. Nothing is stored on Cloudflare. The function refuses applications when the site was built with them closed.

The script fills the Sheet's columns by position, so the function keeps sending the same values whatever the form looks like: all links go in **Link**, and both written answers go in **Experience**. To add a column, add it at the end of `HEADERS` and of the row in the script, add the heading to the existing Sheet by hand, deploy a new version of the web app, and only then change the function.

To set it up:

1. As the OSSAfrica Google account, create an Apps Script project from [`apps-script/volunteer-applications.gs`](apps-script/volunteer-applications.gs). Fill in `SHEET_ID` there, then run `setup` once; it creates the secret under **Project Settings > Script properties**.
2. Deploy it as a web app that runs as that account and that anyone can access. Requests without the secret are refused.
3. In each Cloudflare Pages project, add `VOLUNTEER_SHEET_URL` (the web app URL) and `VOLUNTEER_SHEET_SECRET` (the script's secret) as secrets, then redeploy.
4. For the spam check, create a [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) widget for the site's domains. Set the GitHub Actions variable `VITE_TURNSTILE_SITE_KEY` to its site key and deploy. **After that deploy**, add its secret key to the Pages project as `TURNSTILE_SECRET_KEY` and redeploy. In the other order, every application is refused until the site key is live.

The Sheet's **Dashboard** tab and formatting come from [`apps-script/volunteer-dashboard.gs`](apps-script/volunteer-dashboard.gs), kept as a second file in the same Apps Script project. Run `setupDashboard` there to build or rebuild them. It never changes an application, and the web app does not need a new deployment.

To run it locally, copy `.dev.vars.example` to `.dev.vars`, fill it in, and run `pnpm functions:dev` alongside `pnpm dev`. The form is always visible in development.

## Events Data

Events are managed in the admin at `ossafrica.org/admin` ([ossafrica-website-api](https://github.com/OSSAfrica/ossafrica-website-api)). Before each build, `pnpm events:sync` saves the published events to [`src/data/events.json`](src/data/events.json), so event pages and their share images are generated ahead of time. If the API can't be reached, the build keeps the saved file.

After editing events, press **Update website** in the admin. It triggers this repo's workflow (`repository_dispatch: content-updated`), which rebuilds and deploys `main`.

## Projects Data

The website renders a validated [bundled snapshot](src/data/projects-snapshot.json) immediately, then checks `/api/projects.json` for newer data. A dedicated Cloudflare Worker reads the production project list from its own KV namespace. `/api/projects` remains compatible with older clients. Visitor requests never trigger GitHub fetches. If KV or the update request fails, saved projects remain available; an older response cannot replace a newer list already cached in the browser.

### Background refreshes

The `ossafrica-projects` Worker schedules a refresh daily at **06:17 UTC**, independently of website deployments. The schedule places one small message on Cloudflare Queues; the same Worker consumes it, with at most one refresh at a time and two delayed retries on failure. It fetches all public OSSAfrica repositories and the curated [external projects](src/data/external-projects.json), validates every result, and replaces the saved snapshot only when the whole refresh succeeds. The snapshot has no expiry. Missing repositories, duplicate IDs, incomplete enrichment, private external repositories, and authentication errors fail the refresh while preserving the existing data.

A private GitHub App requests a fresh installation access token on each refresh. These short-lived tokens are never stored in KV or sent to the browser. The App has only read access to Contents and Metadata. Its signing key lives in a Cloudflare secret; it must be replaced if revoked, but routine installation-token expiration is handled automatically.

There are **no scheduled GitHub Actions rebuilds**. GitHub Actions builds and deploys the website when code changes. New projects and updated statistics come from the Worker without redeploying the site. Worker code or curated external-project changes require a Worker deployment.

### One-time GitHub App setup

```bash
pnpm projects:app:setup
```

Open the loopback URL printed by the helper on this computer. GitHub requires an OSSAfrica owner to create and install the App. The helper exchanges the manifest registration code, verifies the installation belongs to OSSAfrica, converts the RSA key to PKCS8, and writes credentials directly into ignored, permission-restricted files under `workers/projects/`. No keys need to be pasted into chat, source code, or a terminal command.

Create the production queue once (it already exists for OSSAfrica), then upload credentials with the initial Worker deployment:

```bash
pnpm exec wrangler queues create ossafrica-project-refresh --config workers/projects/wrangler.jsonc
pnpm exec wrangler deploy --config workers/projects/wrangler.jsonc \
  --secrets-file workers/projects/.secrets.json
```

For later Worker code changes, `pnpm projects:worker:deploy` preserves existing secrets. `pnpm projects:worker:dev` runs a local Worker with local KV; local scheduled tests use `/__scheduled`. The protected operator `POST /refresh` queues a retry and returns HTTP 202; watch the health endpoint for completion. Production and staging must not share the production namespace or Worker routes.

The setup helper's callback URLs are temporary, local registration/install callbacks. Webhooks are disabled; the running Worker uses the installation ID and signing key directly.

### Tracking discrepancies

`/projects-health.json` reports snapshot timestamp, revision, project IDs and count, last refresh attempt, result, additions, GitHub request count, installation-token expiry, and Worker version. It returns HTTP 503 for stale data (over 48 hours), failed/interrupted refreshes, or fallback data. The project API continues serving the last valid list with HTTP 200 during refresh failures. Structured Worker logs and invocation logs retain errors and CPU measurements. No external alert destination is configured automatically.

```bash
pnpm projects:verify
PROJECTS_SITE_URL=https://ossafrica-projects.official-ossafrica.workers.dev pnpm projects:verify
```

The daily job uses Cloudflare Queues because a complete refresh exceeds the Free plan's 10 ms HTTP/Cron CPU budget. Queue consumers have a separate, default 30-second CPU budget on both Free and Paid plans. Queues includes 10,000 operations/day on Free; one successful daily refresh normally uses three operations. A live queued refresh fetched all seven projects using 31 GitHub requests and 39 ms of consumer CPU; its HTTP enqueue used 2 ms. The refresh also uses four concurrent GitHub requests, a capped request budget, request timeouts, and bounded retries. No paid plan upgrade is part of setup. See [Queues limits](https://developers.cloudflare.com/queues/platform/limits/) and [pricing](https://developers.cloudflare.com/queues/platform/pricing/).

### Updating the bundled fallback manually

Local development and website builds work offline using the committed snapshot. To update that backup deliberately, use `pnpm projects:sync` followed by `pnpm build`. The command uses an optional shell `GITHUB_TOKEN` and is not run on a daily schedule or on ordinary website builds. Never put GitHub credentials in `VITE_*` variables.

A full Cloudflare outage can still prevent the website itself from loading. The fallback protects project rendering when the website loads but the data service fails.

## Social previews

Each current main page, project, and event has a branded 1200×630 PNG under `public/og/`. Titles, descriptions, canonical URLs, Open Graph tags, and large Twitter cards come from `src/lib/social.ts`; event metadata uses the same `src/data/events.ts` records as the events UI.

`pnpm build` creates HTML for these routes with metadata already in the response, so sharing crawlers do not need JavaScript. Client navigation updates those same tags. The app entry point and background project refresh remain independent of this build step.

Use `pnpm social:images` to regenerate the committed PNGs after editing preview copy or design. The renderer and layout are in `scripts/generate-social.ts`. It uses the original logo and bundled, licensed Bricolage Grotesque fonts, with no external API or font download during builds. Individual cards for newly discovered projects are generated when the bundled project catalog is next updated and deployed.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Validate the saved snapshot and build for production |
| `pnpm projects:sync` | Refresh and validate the project snapshot from GitHub |
| `pnpm projects:verify` | Check deployed project freshness and consistency |
| `pnpm functions:dev` | Run the volunteer form function locally |
| `pnpm preview` | Preview production build locally |
| `pnpm test` | Run unit tests |
| `pnpm lint` | Lint with Biome |
| `pnpm format` | Format with Biome |
| `pnpm check` | Lint + format check |

## Project Structure

```
scripts/             # Project refresh, static output, deployment verification
public/              # Static assets and Cloudflare headers/redirects
src/
├── components/
│   ├── layout/       # Header, Footer, MainLayout
│   ├── primitives/   # Container, OSSButton
│   ├── shared/       # PageHeader
│   └── ui/           # Button, Carousel
├── data/             # Partners list, events and projects snapshots
├── hooks/            # useProjects
├── lib/              # Events, GitHub/projects helpers, cn
├── routes/           # File-based pages and route sections
└── styles/           # Global styles and design tokens
```

## Backend

Events come from [ossafrica-website-api](https://github.com/OSSAfrica/ossafrica-website-api) at build time. To work with live data locally, run its `pnpm dev` (port 8787), then `pnpm events:sync` here. Without it, the site uses the saved `src/data/events.json`.

## Contributing

We welcome contributions. Please read our contribution guidelines before opening a pull request.

All commits must be signed off to certify the [Developer Certificate of Origin](./DCO.md):

```bash
git commit -s -m "your message"
```
