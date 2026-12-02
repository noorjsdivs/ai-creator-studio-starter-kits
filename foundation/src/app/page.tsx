import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { COURSE_URL, DEMO_URL, PURCHASE_URL, REPO_URL } from "@/lib/kit";

const STACK = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Better Auth", "Prisma 7", "PostgreSQL"];

export default function Home() {
  return (
    <div className="poster min-h-svh overflow-x-clip bg-mat p-1.5 sm:p-3">
      <div className="flex min-h-[calc(100svh-0.75rem)] flex-col border-2 border-foreground bg-background sm:min-h-[calc(100svh-1.5rem)] sm:dark:shadow-[8px_8px_0_var(--signal)]">
        <header className="bar-header">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <Logo href="/" />
            <div className="header-actions">
              <Link href="/login" className="hidden h-9 items-center px-3 text-sm text-paper hover:bg-paper/10 sm:inline-flex">
                Sign in
              </Link>
              <Button asChild size="sm">
                <Link href="/signup">
                  Create account <ArrowRight />
                </Link>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="grid flex-1 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="flex flex-col justify-center gap-7 px-5 py-12 sm:px-10 lg:px-14">
            <p className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase">Foundation starter kit · free</p>
            <h1 className="font-display text-5xl leading-[0.92] text-balance uppercase sm:text-7xl">
              The base of an <span className="bg-poster-yellow px-1 text-ink">AI SaaS</span>, ready to build on
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              The design system, accounts, database and app frame from AI Creator Studio, as a clean Next.js 16 starter. Sign up, sign in, and start
              adding your own product.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/signup">
                  Create an account <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={COURSE_URL} target="_blank" rel="noreferrer">
                  <Play /> Watch the course
                </Link>
              </Button>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Stack">
              {STACK.map((item) => (
                <li key={item} className="border-2 border-foreground px-2 py-1 font-mono text-[11px] tracking-[0.08em] uppercase">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <aside className="relative flex min-h-80 flex-col justify-end border-foreground max-lg:border-t-2 lg:border-l-2">
            <Image src="/studio/night-road.jpg" alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="relative m-4 border-2 border-foreground bg-background p-5 sm:m-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">The full AI Creator Studio</p>
              <p className="mt-2 font-display text-2xl uppercase">Six AI agents, video, a content calendar and Stripe billing</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild>
                  <Link href={PURCHASE_URL} target="_blank" rel="noreferrer">
                    Get the source code · $29 <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={DEMO_URL} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-foreground py-4 pr-20 pl-5 font-mono text-[11px] tracking-[0.12em] uppercase sm:pr-28 sm:pl-10">
          <span className="text-muted-foreground">AI Creator Studio · foundation kit</span>
          <nav aria-label="Links" className="flex flex-wrap gap-x-5 gap-y-2">
            {[
              ["▶ Free course on YouTube", COURSE_URL],
              ["🛒 Full source code · $29", PURCHASE_URL],
              ["🌐 Live demo", DEMO_URL],
              ["GitHub", REPO_URL],
            ].map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:text-primary hover:underline">
                {label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  );
}
