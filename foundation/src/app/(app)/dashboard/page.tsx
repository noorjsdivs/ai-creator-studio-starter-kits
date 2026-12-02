import { ArrowUpRight, Check, Clapperboard, CreditCard, Gauge, Images, Lightbulb, Play, Sparkles, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { getOptionalUser } from "@/lib/http";
import { COURSE_URL, DEMO_URL, PURCHASE_URL } from "@/lib/kit";

export const metadata = { title: "Home" };

const INCLUDED = [
  ["Design system", "Tokens, fonts, light and dark themes, shadcn/ui components in the studio style"],
  ["Accounts", "Better Auth with email and password, Google and GitHub, protected pages"],
  ["Database", "Prisma 7 on PostgreSQL, Docker Compose, migrations and a seed"],
  ["App frame", "Header, mobile drawer, account menu, page header and empty states"],
];

const FULL: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Lightbulb, title: "Brainstorm room", body: "Chat with Grok or Claude, then turn the idea into a brief." },
  { icon: Sparkles, title: "Six AI agents", body: "Research, script, thumbnails, social, storyboard and schedule, streaming live." },
  { icon: Images, title: "Stills and video", body: "Grok Imagine thumbnails and clips up to a minute, in a library." },
  { icon: Clapperboard, title: "Content calendar", body: "Scheduled posts published to a webhook on a cron." },
  { icon: CreditCard, title: "Credits and Stripe", body: "A credit ledger, plans, packs, receipts and the customer portal." },
  { icon: Gauge, title: "Usage and costs", body: "Tokens, prompt caching and the cost of every run." },
];

export default async function DashboardPage() {
  const user = await getOptionalUser();
  const first = user?.name.split(" ")[0] || "there";
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Desk" title={`Today, ${first}`} description="Your foundation is running: the design system, accounts, the database and the app frame. Build your product on top of it." />

      <section aria-labelledby="included" className="border-2 border-foreground">
        <h2 id="included" className="border-b-2 border-foreground px-5 py-3 font-mono text-[11px] tracking-[0.16em] uppercase">
          In this starter kit
        </h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {INCLUDED.map(([title, body], i) => (
            <li key={title} className="border-foreground p-5 max-lg:border-b-2 sm:odd:border-r-2 lg:border-r-2 lg:last:border-r-0" style={{ borderTopWidth: 0 }}>
              <div className="flex items-center gap-2 font-display text-xl uppercase">
                <span className={i % 2 ? "grid size-6 place-items-center bg-poster-yellow text-ink" : "grid size-6 place-items-center bg-signal text-paper"}>
                  <Check className="size-4" />
                </span>
                {title}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="full" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">The full AI Creator Studio</p>
            <h2 id="full" className="font-display text-3xl uppercase">What the full app adds</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href={DEMO_URL} target="_blank" rel="noreferrer">
                Try the live demo <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={COURSE_URL} target="_blank" rel="noreferrer">
                <Play /> Watch the 13-hour course
              </Link>
            </Button>
            <Button asChild>
              <Link href={PURCHASE_URL} target="_blank" rel="noreferrer">
                Get the full source code · $29 <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FULL.map((item) => (
            <li key={item.title} className="relative border-2 border-foreground bg-card p-5 shadow-[4px_4px_0_var(--foreground)]">
              <span className="absolute top-3 right-3 border-2 border-foreground px-1.5 font-mono text-[10px] tracking-[0.14em] uppercase">Full version</span>
              <item.icon className="size-6 text-primary" />
              <h3 className="mt-3 font-display text-xl uppercase">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
