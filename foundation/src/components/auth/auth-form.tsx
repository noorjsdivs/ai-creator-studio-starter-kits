"use client";

import { ArrowRight, Check, Loader2, Lock, Mail, UserRound, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { TextGenerate } from "@/components/motion/text-generate";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { safeNextPath } from "@/lib/safe-url";
import { cn } from "@/lib/utils";
import { useSessionActions } from "@/stores/session-provider";

const STRENGTH_LABELS = ["Too short", "Weak", "Fair", "Good", "Strong"];

const BAYS = ["Research", "Script", "Thumbnail", "Social", "Schedule"];

/** Closing quote waits until the last word has finished its reveal. */
function quoteMarkDelay(quote: string) {
  const words = quote.split(" ").filter(Boolean).length;
  return 260 + Math.max(0, words - 1) * 70 + 550;
}

function passwordStrength(value: string) {
  if (value.length < 8) return 0;
  let score = 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value) || value.length >= 14) score++;
  return score;
}

export function AuthForm({
  mode,
  oauth,
}: {
  mode: "login" | "signup";
  oauth: { google: boolean; github: boolean };
}) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNextPath(params.get("next")) ?? "/dashboard";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const { invalidate } = useSessionActions();
  const [pending, setPending] = useState(false);
  const isSignup = mode === "signup";
  const strength = passwordStrength(password);
  const hasOauth = oauth.google || oauth.github;
  const title = isSignup ? "Create your studio" : "Welcome back";

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (isSignup && name.trim().length < 2) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email.";
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    if (isSignup && !agreed) nextErrors.terms = "Agree to the terms to create a studio.";
    if (nextErrors.name || nextErrors.email || nextErrors.password || nextErrors.terms) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setPending(true);
    const result = isSignup
      ? await authClient.signUp.email({ name, email, password, callbackURL: "/dashboard" })
      : await authClient.signIn.email({ email, password, callbackURL: next });
    setPending(false);
    if (result.error) {
      const message = result.error.message || (isSignup ? "Could not create your studio." : "Could not sign you in.");
      const code = "code" in result.error && typeof result.error.code === "string" ? result.error.code : undefined;
      setErrors({ [fieldForAuthError(code, message)]: message });
      return;
    }
    invalidate();
    router.push(next);
    router.refresh();
  }

  async function social(provider: "google" | "github") {
    await authClient.signIn.social({ provider, callbackURL: next });
  }

  return (
    <div className="poster min-h-svh overflow-x-clip bg-mat p-1.5 sm:p-3">
      <div className="flex min-h-[calc(100svh-0.75rem)] flex-col border-2 border-foreground bg-background text-foreground sm:min-h-[calc(100svh-1.5rem)] sm:dark:shadow-[8px_8px_0_var(--signal)]">
        <header className="bar-header">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <Logo href="/" />
            <ThemeToggle />
          </div>
        </header>
        <div className="grid flex-1 lg:grid-cols-2">
          <StudioStage mode={mode} />
          <main className="flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-12">
            <form noValidate onSubmit={onSubmit} className="animate-rise mx-auto w-full max-w-md">
              <p className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase">
                {isSignup ? "New studio" : "Sign in"}
              </p>
              <TextGenerate as="h1" words={title} className="font-display mt-3 text-4xl leading-none text-balance sm:text-[2.6rem]" />
              <p className="mt-3 text-sm text-pretty text-muted-foreground">
                {isSignup
                  ? "Create your account. It takes ten seconds."
                  : "Pick up the draft you left on the desk."}
              </p>

              {hasOauth ? (
                <>
                  <div className="mt-7 grid gap-2 sm:grid-cols-2">
                    {oauth.google ? (
                      <OauthButton mark="G" markClass="bg-poster-yellow text-ink" onClick={() => social("google")}>
                        Continue with Google
                      </OauthButton>
                    ) : null}
                    {oauth.github ? (
                      <OauthButton mark={<GitHubIcon />} markClass="bg-ink text-paper" onClick={() => social("github")}>
                        Continue with GitHub
                      </OauthButton>
                    ) : null}
                  </div>
                  <div className="my-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    <div className="h-px flex-1 bg-border" />
                    or with email
                    <div className="h-px flex-1 bg-border" />
                  </div>
                </>
              ) : (
                <div className="mt-7" />
              )}

              <div className="space-y-4">
                {isSignup ? (
                  <IconField id="name" label="Name" icon={UserRound} error={errors.name}>
                    <Input
                      id="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        clearError("name");
                      }}
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={fieldClass}
                    />
                  </IconField>
                ) : null}
                <IconField id="email" label="Email" icon={Mail} error={errors.email}>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      clearError("email");
                    }}
                    autoComplete="email"
                    placeholder="name@company.com"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={fieldClass}
                  />
                </IconField>
                <IconField id="password" label="Password" icon={Lock} error={errors.password}>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      clearError("password");
                    }}
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    placeholder={isSignup ? "At least 8 characters" : "Your password"}
                    aria-invalid={errors.password ? true : undefined}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    className={fieldClass}
                  />
                </IconField>
                {isSignup && password ? (
                  <div className="flex items-center gap-3" aria-live="polite">
                    <div className="flex flex-1 gap-1" aria-hidden>
                      {Array.from({ length: 4 }).map((_, index) => (
                        <span
                          key={index}
                          className={cn(
                            "h-1 flex-1 transition-colors",
                            index < strength ? (strength >= 3 ? "bg-signal" : "bg-poster-yellow") : "bg-muted",
                          )}
                        />
                      ))}
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                      {STRENGTH_LABELS[strength]}
                    </span>
                  </div>
                ) : null}
              </div>

              {isSignup ? (
                <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(event) => {
                      setAgreed(event.target.checked);
                      clearError("terms");
                    }}
                    className="peer sr-only"
                  />
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center border-2 border-foreground bg-background transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:[&_svg]:opacity-100 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50">
                    <Check aria-hidden className="size-3 text-primary-foreground opacity-0" />
                  </span>
                  <span className="min-w-0">I agree to the Terms of Service and Privacy Policy.</span>
                </label>
              ) : null}
              {errors.terms ? (
                <p id="terms-error" role="alert" className="mt-2 text-sm text-destructive">
                  {errors.terms}
                </p>
              ) : null}

              <Button type="submit" className="mt-6 h-11 w-full" disabled={pending}>
                {pending ? <Loader2 className="animate-spin" /> : null}
                {pending ? (isSignup ? "Creating your studio" : "Signing in") : isSignup ? "Create your studio" : "Enter the studio"}
                {pending ? null : <ArrowRight />}
              </Button>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                {isSignup ? "Already have a studio?" : "New here?"}{" "}
                <Link href={isSignup ? "/login" : "/signup"} className="font-medium text-foreground underline-offset-4 hover:text-primary hover:underline">
                  {isSignup ? "Sign in" : "Create one"}
                </Link>
              </p>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}

const fieldClass = "h-11 rounded-none border-2 border-foreground bg-background pl-10 shadow-none";

const STAGES = {
  login: {
    image: "/studio/night-road.jpg",
    caption: "Still rolling",
    quote: "Leave the desk mid-sentence. It is still here when you come back.",
  },
  signup: {
    image: "/studio/signup-night.jpg",
    caption: "On the desk",
    quote: "From the first sentence to the first cut, without the busywork.",
  },
} as const;

const BAY_MARKS = ["bg-signal text-paper", "bg-mute-fill text-ink", "bg-paper text-ink", "bg-poster-yellow text-ink", "bg-signal text-paper"] as const;

function StudioStage({ mode }: { mode: "login" | "signup" }) {
  const stage = STAGES[mode];
  return (
    <aside className="relative isolate flex min-h-64 flex-col justify-end overflow-hidden border-b-2 border-foreground sm:min-h-80 lg:min-h-[32rem] lg:border-r-2 lg:border-b-0">
      <Image
        key={stage.image}
        src={stage.image}
        alt=""
        fill
        priority
        className="stage-photo object-cover"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-ink/75" />
      <figure key={mode} className="relative z-10 flex flex-col justify-end p-5 text-paper sm:p-8 lg:p-10">
        <figcaption className="animate-rise font-mono text-[10px] tracking-[0.2em] text-paper/70 uppercase" style={{ animationDelay: "180ms" }}>
          {stage.caption}
        </figcaption>
        <blockquote className="font-display mt-3 max-w-md text-2xl leading-tight text-balance sm:text-3xl lg:text-4xl">
          “<TextGenerate words={stage.quote} delay={260} />
          <span className="inline-block animate-word-in" style={{ animationDelay: `${quoteMarkDelay(stage.quote)}ms` }}>”</span>
        </blockquote>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {BAYS.map((bay, index) => (
            <li
              key={bay}
              className={cn("bay-wave inline-flex items-center gap-1.5 border-2 border-ink px-2 py-1 text-[11px] font-medium", BAY_MARKS[index])}
              style={{ animationDelay: `${420 + index * 90}ms` }}
            >
              <span className="font-mono text-[10px]">0{index + 1}</span>
              {bay}
            </li>
          ))}
        </ul>
      </figure>
    </aside>
  );
}

type FieldErrors = { name?: string; email?: string; password?: string; terms?: string };

function fieldForAuthError(code: string | undefined, message: string): keyof FieldErrors {
  const haystack = `${code ?? ""} ${message}`.toLowerCase();
  if (haystack.includes("email") && haystack.includes("password")) return "email";
  if (haystack.includes("password")) return "password";
  if (haystack.includes("name")) return "name";
  if (haystack.includes("terms")) return "terms";
  return "email";
}

function IconField({
  id,
  label,
  icon: Icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function OauthButton({
  mark,
  markClass,
  children,
  onClick,
}: {
  mark: ReactNode;
  markClass: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-full items-center gap-3 border-2 border-foreground bg-background px-2 text-left text-sm font-medium text-foreground hover:bg-muted"
    >
      <span className={cn("grid size-8 shrink-0 place-items-center border-2 border-foreground font-display text-lg leading-none", markClass)}>
        {mark}
      </span>
      {children}
    </button>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
