"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useStore } from "zustand";
import { createSessionStore, type SessionStore, type SessionStoreApi, type SessionUser } from "./session-store";

/*
 * Zustand's Next.js pattern: create the store inside a provider, not at module
 * scope. A module-level store would be shared by every request the server
 * renders, which could leak one user's session into another's HTML.
 */

const SessionStoreContext = createContext<SessionStoreApi | null>(null);

export function SessionStoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(() => createSessionStore());
  return <SessionStoreContext.Provider value={store}>{children}</SessionStoreContext.Provider>;
}

function useSessionStoreApi() {
  const store = useContext(SessionStoreContext);
  if (!store) throw new Error("Session hooks must be used inside <SessionStoreProvider>.");
  return store;
}

/** Read one slice of the session. Pass a selector so the component re-renders only when that slice changes. */
export function useSession<T>(selector: (state: SessionStore) => T): T {
  return useStore(useSessionStoreApi(), selector);
}

/** The store's actions. They never change, so this does not cause re-renders. */
export function useSessionActions() {
  const store = useSessionStoreApi();
  const state = store.getState();
  return {
    hydrate: state.hydrate,
    load: state.load,
    patchUser: state.patchUser,
    invalidate: state.invalidate,
    signOut: state.signOut,
  };
}

const RECHECK_AFTER_MS = 30_000;

/**
 * For pages the server does not personalize, like the home page. Loads the
 * session once, then checks again when the tab comes back into view, so a
 * sign-in or sign-out in another tab shows up here.
 */
export function useLoadSession() {
  const store = useSessionStoreApi();
  useEffect(() => {
    const { status, load } = store.getState();
    if (status === "unknown") void load();

    function recheck() {
      if (document.visibilityState !== "visible") return;
      const { checkedAt, status: current } = store.getState();
      if (current === "unknown" || !checkedAt || Date.now() - checkedAt > RECHECK_AFTER_MS) {
        void store.getState().load({ silent: true });
      }
    }
    document.addEventListener("visibilitychange", recheck);
    return () => document.removeEventListener("visibilitychange", recheck);
  }, [store]);
}

/**
 * For the signed-in shell. The server already knows the user, so seed the
 * store from that instead of fetching. Returns the store's user once it
 * matches, so client-side updates (the name) show immediately; until
 * then it returns the server's copy, so the first paint is never empty.
 */
export function useServerSession(serverUser: SessionUser): SessionUser {
  const store = useSessionStoreApi();
  const { id, name, email, image } = serverUser;

  useEffect(() => {
    store.getState().hydrate({ id, name, email, image });
  }, [store, id, name, email, image]);

  const user = useStore(store, (state) => state.user);
  return user && user.id === serverUser.id ? user : serverUser;
}
