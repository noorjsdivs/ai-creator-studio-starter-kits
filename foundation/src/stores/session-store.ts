import { createStore } from "zustand/vanilla";

/**
 * Who is signed in.
 *
 * One store per browser tab (see SessionStoreProvider). The signed-in shell
 * hydrates it from the server render; public pages load it from /api/me. Profile changes
 * write here, so the header updates without a router.refresh().
 */

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

/** unknown: never checked. loading: first check in flight. */
export type SessionStatus = "unknown" | "loading" | "authenticated" | "guest";

export type SessionState = {
  status: SessionStatus;
  user: SessionUser | null;
  /** When the session was last confirmed with the server, in ms. */
  checkedAt: number | null;
};

export type SessionActions = {
  /** Set the session from data the server already has (the app shell). */
  hydrate: (user: SessionUser | null) => void;
  /**
   * Ask the server who is signed in. Concurrent calls share one request.
   * `silent` keeps the current UI instead of showing a loading state.
   */
  load: (options?: { silent?: boolean }) => Promise<SessionUser | null>;
  patchUser: (patch: Partial<Omit<SessionUser, "id">>) => void;
  /** Forget the cached answer, for example right after signing in. */
  invalidate: () => void;
  signOut: () => Promise<void>;
};

export type SessionStore = SessionState & SessionActions;

export type SessionDeps = {
  fetchMe: () => Promise<Response>;
  signOut: () => Promise<unknown>;
  now: () => number;
};

const defaultDeps: SessionDeps = {
  fetchMe: () => fetch("/api/me", { cache: "no-store", credentials: "same-origin" }),
  signOut: async () => {
    const { authClient } = await import("@/lib/auth-client");
    return authClient.signOut();
  },
  now: () => Date.now(),
};

function pickUser(raw: unknown): SessionUser | null {
  if (!raw || typeof raw !== "object") return null;
  const user = raw as Record<string, unknown>;
  if (typeof user.id !== "string" || typeof user.email !== "string") return null;
  return {
    id: user.id,
    name: typeof user.name === "string" ? user.name : "",
    email: user.email,
    image: typeof user.image === "string" ? user.image : null,
  };
}

export function createSessionStore(initial?: Partial<SessionState>, deps: SessionDeps = defaultDeps) {
  // Every write bumps this, so a slow /api/me response cannot overwrite newer state.
  let version = 0;
  let inflight: Promise<SessionUser | null> | null = null;

  return createStore<SessionStore>()((set, get) => ({
    status: "unknown",
    user: null,
    checkedAt: null,
    ...initial,

    hydrate: (user) => {
      version += 1;
      set({ user, status: user ? "authenticated" : "guest", checkedAt: deps.now() });
    },

    load: (options) => {
      if (inflight) return inflight;
      const started = ++version;
      if (!options?.silent || get().status === "unknown") set({ status: "loading" });

      inflight = (async () => {
        try {
          const response = await deps.fetchMe();
          let user: SessionUser | null = null;
          if (response.ok) {
            const body = (await response.json().catch(() => null)) as { user?: unknown } | null;
            user = pickUser(body?.user);
          } else if (response.status !== 401) {
            throw new Error(`/api/me returned ${response.status}`);
          }
          if (started === version) {
            set({ user, status: user ? "authenticated" : "guest", checkedAt: deps.now() });
          }
          return user;
        } catch (error) {
          console.error("[session] could not load the session", error);
          // Keep a known answer. With none, fall back to the signed-out UI:
          // the sign-in page sends a signed-in visitor on to the studio.
          if (started === version && get().status === "loading") set({ status: "guest", user: null });
          return get().user;
        } finally {
          inflight = null;
        }
      })();
      return inflight;
    },

    patchUser: (patch) => {
      const { user } = get();
      if (!user) return;
      version += 1;
      set({ user: { ...user, ...patch } });
    },

    invalidate: () => {
      version += 1;
      set({ status: "unknown", checkedAt: null });
    },

    signOut: async () => {
      await deps.signOut();
      version += 1;
      set({ user: null, status: "guest", checkedAt: deps.now() });
    },
  }));
}

export type SessionStoreApi = ReturnType<typeof createSessionStore>;
