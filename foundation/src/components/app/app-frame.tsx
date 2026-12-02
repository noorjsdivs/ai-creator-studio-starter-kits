"use client";

import { LayoutDashboard, LogOut, Menu, Settings, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { UserAvatar } from "@/components/app/user-avatar";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { SessionUser } from "@/stores/session-store";
import { useServerSession, useSessionActions } from "@/stores/session-provider";

type NavLink = { href: string; label: string; icon: LucideIcon };

/** Add your own pages here: they show in the header on wide screens and in the drawer on narrow ones. */
const NAV: NavLink[] = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/settings", label: "Settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppFrame({ user: serverUser, children }: { user: SessionUser; children: React.ReactNode }) {
  const user = useServerSession(serverUser);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-svh overflow-x-clip bg-mat p-1.5 sm:p-3">
      <div className="studio-frame flex min-h-[calc(100svh-0.75rem)] flex-col border-2 border-foreground bg-background sm:min-h-[calc(100svh-1.5rem)] sm:dark:shadow-[8px_8px_0_var(--signal)]">
        <header className="bar-header sticky top-0 z-40">
          <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6">
            <Logo href="/dashboard" className="min-w-0" />
            <nav className="hidden items-center gap-1 text-sm lg:flex" aria-label="Main">
              {NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={cn("inline-flex h-9 items-center px-3", isActive(pathname, link.href) ? "bg-signal font-semibold text-paper" : "text-paper hover:bg-paper/10")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="header-actions ml-auto">
              <UserMenu user={user} />
              <ThemeToggle />
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-9 shrink-0 border-2 border-paper bg-transparent text-paper shadow-none hover:bg-paper hover:text-ink lg:hidden"
                    aria-label="Open navigation"
                  >
                    <Menu />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="studio-frame w-[260px]! max-w-none! gap-0 border-r-2 border-foreground bg-background p-0">
                  <SheetTitle className="sr-only">Navigation</SheetTitle>
                  <div className="flex h-16 items-center border-b-2 border-foreground px-5">
                    <Logo href="/dashboard" onClick={() => setOpen(false)} />
                  </div>
                  <nav className="space-y-1 px-3 py-4" aria-label="Main">
                    {NAV.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(pathname, link.href) ? "page" : undefined}
                        className={cn(
                          "flex h-10 items-center gap-2.5 px-2.5 text-sm",
                          isActive(pathname, link.href) ? "bg-foreground font-medium text-background" : "text-muted-foreground hover:bg-foreground/8 hover:text-foreground",
                        )}
                      >
                        <link.icon className="size-4" />
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] min-w-0 flex-1 px-4 py-6 sm:px-6 md:py-8">{children}</main>
      </div>
    </div>
  );
}

function UserMenu({ user }: { user: SessionUser }) {
  const router = useRouter();
  const { signOut: endSession } = useSessionActions();

  async function signOut() {
    await endSession();
    router.push("/");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex size-9 items-center justify-center overflow-hidden bg-poster-yellow text-sm font-semibold text-ink outline-none"
          aria-label={`Account menu for ${user.name}`}
        >
          {user.image ? <UserAvatar name={user.name} image={user.image} square className="size-9" /> : user.name.trim().charAt(0).toUpperCase() || "?"}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="studio-frame w-56 border-2 border-foreground">
        <DropdownMenuLabel className="font-normal">
          <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Settings /> Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={signOut}>
          <LogOut /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
