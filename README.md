<div align="center">

<a href="https://youtu.be/t8Yy31EH1GM" title="Watch the free 13-hour course on YouTube">
  <img src="assets/course-on-youtube.jpg" alt="Build an AI SaaS with Next.js 16: watch the free 13-hour course on YouTube" width="100%" />
</a>

<sub>▶ Click the image to watch the free 13-hour course on YouTube</sub>

# AI Creator Studio · Starter Kits

**Free, runnable starter kits from [AI Creator Studio](https://aicreator.reactbd.com): a full-stack AI SaaS built with Next.js 16.**
Start from the same foundation the course builds on, then add your own product.

[![Watch the 13-hour course](https://img.shields.io/badge/YouTube-Watch_the_13--hour_course-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/t8Yy31EH1GM)
[![Get the full source code](https://img.shields.io/badge/Full_source_code-%2429-FF2E93?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://buymeacoffee.com/reactbd/e/605148)
[![Live demo](https://img.shields.io/badge/Live_demo-aicreator.reactbd.com-111111?style=for-the-badge&logo=vercel&logoColor=white)](https://aicreator.reactbd.com)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs) ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=fff) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=fff) ![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma) ![License: MIT](https://img.shields.io/badge/License-MIT-yellow)

</div>

---

## Links

| | |
| --- | --- |
| ▶ **Free 13-hour course (YouTube)** | [youtu.be/t8Yy31EH1GM](https://youtu.be/t8Yy31EH1GM) |
| 🛒 **Full source code ($29)** | [buymeacoffee.com/reactbd/e/605148](https://buymeacoffee.com/reactbd/e/605148) |
| 🌐 **Live demo** (press "Try the demo account") | [aicreator.reactbd.com](https://aicreator.reactbd.com) |
| 🧰 **This starter kit** | [foundation/](foundation) · [setup guide](foundation/README.md) |
| ☕ **More projects by reactbd** | [buymeacoffee.com/reactbd](https://buymeacoffee.com/reactbd/extras) |

## The kits

| Kit | What you get | Run it |
| --- | --- | --- |
| [**foundation**](foundation) | The design system, accounts (Better Auth), the database (Prisma 7 + PostgreSQL) and the app frame of AI Creator Studio, as a clean Next.js 16 starter | `cd foundation && pnpm install && pnpm run setup && pnpm dev` |

More kits will land here as the course grows. Watch the repo to get them.

## Quick start

```bash
git clone https://github.com/noorjsdivs/ai-creator-studio-starter-kits.git
cd ai-creator-studio-starter-kits/foundation
corepack enable          # gives you the pinned pnpm
pnpm install
pnpm run setup           # .env + secret, Postgres in Docker, migrations, demo account
pnpm dev                 # http://localhost:3000
```

Sign in with `demo@example.com` / `DemoStudio123!`, or create your own account. Requirements: Node.js 22+ (24 recommended), pnpm 10 and Docker Desktop. Full guide: [foundation/README.md](foundation/README.md).

<table>
  <tr>
    <td><img src="assets/foundation-landing.png" alt="Foundation landing page" /></td>
    <td><img src="assets/foundation-signup.png" alt="Sign up" /></td>
  </tr>
  <tr>
    <td><img src="assets/foundation-dashboard.png" alt="Dashboard" /></td>
    <td><img src="assets/foundation-dashboard-dark.png" alt="Dashboard in dark mode" /></td>
  </tr>
</table>

## Get the full app

<a href="https://buymeacoffee.com/reactbd/e/605148" title="Get the full AI Creator Studio source code">
  <img src="assets/hero.png" alt="AI Creator Studio: the full source code" width="100%" />
</a>

The kit is the base. The **[full AI Creator Studio source code ($29)](https://buymeacoffee.com/reactbd/e/605148)** is the complete app: six streaming AI agents, stills and video, a content calendar, Stripe billing, tests and docs. **[Try it live first](https://aicreator.reactbd.com).**

## Foundation vs. the full AI Creator Studio

| | Foundation kit (free) | [Full source code ($29)](https://buymeacoffee.com/reactbd/e/605148) |
| --- | :---: | :---: |
| Next.js 16, React 19, TypeScript strict, Tailwind CSS 4, shadcn/ui | ✅ | ✅ |
| Design system: tokens, fonts, light and dark themes, logo | ✅ | ✅ |
| Accounts: email and password, Google and GitHub (Better Auth) | ✅ | ✅ |
| Prisma 7 + PostgreSQL, Docker Compose, migrations, seed | ✅ | ✅ |
| App frame: header, mobile drawer, account menu, settings | ✅ | ✅ |
| One-command setup, CI | ✅ | ✅ |
| Brainstorm room (chat with Grok or Claude → project brief) | | ✅ |
| Six AI agents: research, script, thumbnails, social, storyboard, schedule | | ✅ |
| Streaming (SSE), structured output, prompt caching, cost per run | | ✅ |
| Grok Imagine thumbnail stills and video clips up to a minute, a media library | | ✅ |
| Content calendar with cron publishing to webhooks (Inngest + Vercel Cron) | | ✅ |
| Credits ledger, Stripe plans, credit packs, customer portal, receipt emails | | ✅ |
| Public landing site with pricing, onboarding, usage dashboard | | ✅ |
| 73 tests, full docs, deployment guide (Vercel + Neon) | | ✅ |

**See it running:** [aicreator.reactbd.com](https://aicreator.reactbd.com) is the full app in demo mode. Press **Try the demo account** on the sign-in page; AI answers there are sample data, so no API keys are involved.

## Learn it step by step

The free **13-hour course** builds the whole app from an empty folder, with every command and every documentation page on screen:
**▶ [youtu.be/t8Yy31EH1GM](https://youtu.be/t8Yy31EH1GM)**

## Deploy

Each kit is a standard Next.js app. On [Vercel](https://vercel.com/new): import the repository, set the **Root Directory** to `foundation`, add a Postgres (for example Neon from the Vercel Marketplace) and the variables from [`foundation/.env.example`](foundation/.env.example), then deploy. Apply the schema once with `pnpm db:deploy`. Details: [foundation/README.md](foundation/README.md#deploy).

## FAQ

**Is the foundation kit really free?** Yes, MIT licensed. Use it for anything, commercial included.

**What's the difference from the paid code?** The kit is the base layer. The paid source code is the complete AI Creator Studio: the agents, the studio, media, the calendar, billing, tests and docs. See the table above.

**Do I need an AI API key for the kit?** No. The kit has no AI features; it runs with just a database.

**Where do I ask questions?** Open an issue here, or message me on [Buy Me a Coffee](https://buymeacoffee.com/reactbd).

## License

The starter kits are [MIT](LICENSE). The full AI Creator Studio source code is sold separately under its own license on [Buy Me a Coffee](https://buymeacoffee.com/reactbd/e/605148).

<div align="center"><sub>Made by <a href="https://buymeacoffee.com/reactbd">reactbd</a> · <a href="https://youtu.be/t8Yy31EH1GM">Watch the course</a> · <a href="https://buymeacoffee.com/reactbd/e/605148">Get the full source code</a></sub></div>
