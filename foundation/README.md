# AI Creator Studio · Foundation kit

The base layer of [AI Creator Studio](https://aicreator.reactbd.com): a Next.js 16 starter with the studio's design system, accounts, a database and the app frame. Clone it, run one command, and build your own product on top.

<a href="https://youtu.be/t8Yy31EH1GM" title="Watch the free 13-hour course on YouTube">
  <img src="../assets/course-on-youtube.jpg" alt="Watch the free 13-hour course on YouTube" width="100%" />
</a>

**▶ [Watch the free 13-hour course](https://youtu.be/t8Yy31EH1GM)** · **🛒 [Get the full AI Creator Studio source code ($29)](https://buymeacoffee.com/reactbd/e/605148)** · **🌐 [Live demo](https://aicreator.reactbd.com)** · **🧰 [All starter kits](https://github.com/noorjsdivs/ai-creator-studio-starter-kits)**

## What's inside

- **Next.js 16.4** (App Router, Cache Components, React Compiler, Turbopack), **React 19.3**, **TypeScript** strict
- **Design system**: Tailwind CSS 4 tokens, Barlow / Barlow Condensed / IBM Plex Mono, light and dark themes (next-themes), shadcn/ui components restyled in the studio's poster look, the logo
- **Accounts**: Better Auth with email and password, plus Google and GitHub sign-in that switch on when their keys are set; protected pages, a session store (zustand) and `/api/me`
- **Database**: Prisma 7 with the PostgreSQL adapter, the four auth tables, a migration, a seed, Docker Compose
- **App frame**: header navigation, a mobile drawer, the account menu, page header and empty states, a dashboard and a settings page
- **Quality**: ESLint, typecheck, Vitest, security headers, a health check, GitHub Actions CI

## Requirements

| Tool | Version |
| --- | --- |
| Node.js | 22 or newer (24 recommended, see `.nvmrc`) |
| pnpm | 10, via `corepack enable` |
| Docker Desktop | for the local Postgres (or bring your own and use `--no-docker`) |

## Get started

```bash
corepack enable
pnpm install
pnpm run setup
pnpm dev
```

`pnpm run setup` creates `.env` from `.env.example`, generates `BETTER_AUTH_SECRET`, starts Postgres in Docker, applies the migration and seeds a demo account. Open [http://localhost:3000](http://localhost:3000) and sign in with `demo@example.com` / `DemoStudio123!`, or create an account.

Already running Postgres? Put its URL in `.env` as `DATABASE_URL` and run `pnpm run setup --no-docker`. Port 5432 taken by another Postgres? Setup stops and tells you; change the port in `docker-compose.yml` and in `DATABASE_URL`.

## Environment variables

| Variable | Required | Where it comes from |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Local: the default matches `docker compose up -d`. Hosted: [Neon](https://console.neon.tech) or [Supabase](https://supabase.com/dashboard), pooled connection string |
| `BETTER_AUTH_SECRET` | Yes | Any long random string: `openssl rand -base64 32` (setup fills it in) |
| `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL` | Yes | `http://localhost:3000` locally, your domain in production |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | No | [Google Cloud → Credentials](https://console.cloud.google.com/apis/credentials). Redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google` |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | No | [GitHub → OAuth Apps](https://github.com/settings/developers). Callback: `<BETTER_AUTH_URL>/api/auth/callback/github` |
| `NEXT_PUBLIC_SHOW_PURCHASE_BUTTON` | No | `0` hides the floating "get the full app" button |

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start on port 3000 |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` · `pnpm typecheck` · `pnpm test` | ESLint, TypeScript, Vitest |
| `pnpm db:migrate` | Create and apply a migration after editing `prisma/schema.prisma` |
| `pnpm db:deploy` | Apply existing migrations (production) |
| `pnpm db:seed` | Re-create the demo account |
| `pnpm db:studio` | Browse the database |

## Project structure

```text
foundation/
├── prisma/                 schema (User, Session, Account, Verification), migration, seed
├── public/studio/          artwork for the auth pages
├── scripts/setup.mjs       one-command setup
└── src/
    ├── app/
    │   ├── page.tsx        landing page
    │   ├── login/ signup/  auth pages
    │   ├── (app)/          signed-in area: dashboard/, settings/ inside the app frame
    │   └── api/            auth/[...all], me, health
    ├── components/
    │   ├── ui/             shadcn/ui components in the studio style
    │   ├── app/            app frame, page header, states, profile form
    │   ├── auth/           the sign-in / sign-up form
    │   └── brand/ kit/     logo, the floating purchase button
    ├── lib/                auth (Better Auth), prisma, http helpers, utils
    └── stores/             session store (zustand)
```

**Add a page:** create `src/app/(app)/your-page/page.tsx` and add it to `NAV` in `src/components/app/app-frame.tsx`. It is protected and framed automatically.

## Deploy

1. Push to your own Git repository and import it on [vercel.com/new](https://vercel.com/new) (set the Root Directory to `foundation` if you deploy from this monorepo).
2. Add a Postgres: Vercel → Storage → Create Database → Neon (free plan). It sets `DATABASE_URL`.
3. Add `BETTER_AUTH_SECRET` (new random value), `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` (your domain).
4. Deploy, then apply the schema once: `DATABASE_URL="<neon url>" pnpm db:deploy`.
5. Check `https://your-domain/api/health` returns `{"ok":true,"database":true}`.

## Want the whole app?

This kit is the base. The [full AI Creator Studio source code](https://buymeacoffee.com/reactbd/e/605148) adds the brainstorm room, six streaming AI agents (Grok and Claude), thumbnail stills and video, a content calendar with cron publishing, credits with Stripe plans and packs, a usage dashboard, the public site, 73 tests and full docs. Try it first at [aicreator.reactbd.com](https://aicreator.reactbd.com), or build it with the [free course](https://youtu.be/t8Yy31EH1GM).

## License

MIT. See [LICENSE](../LICENSE).
