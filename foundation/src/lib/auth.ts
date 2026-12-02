import { betterAuth } from "better-auth";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "@/lib/prisma";

const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
const githubConfigured = Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);

const baseURL = process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL,
  // Requests from any other origin are refused (CSRF protection). In development, also accept the
  // 127.0.0.1 twin of a localhost URL, so the app works at either address.
  trustedOrigins:
    process.env.NODE_ENV !== "production" && baseURL.includes("//localhost")
      ? [baseURL.replace("//localhost", "//127.0.0.1")]
      : [],
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders: {
    ...(googleConfigured
      ? { google: { clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! } }
      : {}),
    ...(githubConfigured
      ? { github: { clientId: process.env.GITHUB_CLIENT_ID!, clientSecret: process.env.GITHUB_CLIENT_SECRET! } }
      : {}),
  },
  advanced: {
    database: {
      joins: true,
    },
  },
  plugins: [nextCookies()],
});

export const oauthAvailability = {
  google: googleConfigured,
  github: githubConfigured,
};
