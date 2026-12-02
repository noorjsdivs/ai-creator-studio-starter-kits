import { connection } from "next/server";
import { oauthAvailability } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/** Is the app up, does the database answer, which sign-in providers are on. Never returns a secret. */
export async function GET() {
  await connection();
  let database = false;
  try {
    await prisma.$queryRaw`SELECT 1`;
    database = true;
  } catch {}
  return Response.json({ ok: database, database, oauth: oauthAvailability }, { status: database ? 200 : 503 });
}
