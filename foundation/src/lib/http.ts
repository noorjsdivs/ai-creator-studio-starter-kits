import "server-only";

import { headers } from "next/headers";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { HttpError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";

export { HttpError };

export async function getOptionalUser() {
  await connection();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return null;
  return prisma.user.findUnique({ where: { id: session.user.id } });
}

export async function requireUser() {
  const user = await getOptionalUser();
  if (!user) throw new HttpError(401, "Sign in required");
  return user;
}

export function jsonError(error: unknown) {
  if (error instanceof HttpError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error(error);
  return Response.json({ error: "Something went wrong. Try again." }, { status: 500 });
}
