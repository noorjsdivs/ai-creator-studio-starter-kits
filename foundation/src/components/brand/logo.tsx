import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Solid A, the same lockup shape as a product mark beside its name.
 * One color at rest. The crossbar takes ember only while the lockup is hovered.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={cn("size-7 shrink-0", className)}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M16 3.4 28.4 29.2h-5.7l-1.95-5.15H11.25L9.3 29.2H3.6L16 3.4Zm0 9.7 2.55 6.7h-5.1L16 13.1Z"
      />
      <path
        d="M12.4 22.15h7.2"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
      />
    </svg>
  );
}

export function Logo({ href = "/", className, onClick }: { href?: string; className?: string; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group/logo inline-flex min-w-0 items-center gap-2 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/50",
        className,
      )}
    >
      <LogoMark className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/logo:scale-105" />
      <span className="relative min-w-0 whitespace-nowrap max-[379px]:sr-only">
        <span className="relative block overflow-hidden">
          <span className="font-sans text-[0.95rem] leading-none font-semibold tracking-[-0.034em] sm:text-[1.0625rem]">
            AI Creator Studio
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[38%] bg-brand opacity-0 mix-blend-multiply motion-safe:group-hover/logo:animate-logo-sheen"
          />
        </span>
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-brand group-hover/logo:scale-x-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
        />
      </span>
    </Link>
  );
}
