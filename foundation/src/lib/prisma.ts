import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient; prismaSchema?: string };

/** Every model and field name. It changes when `prisma generate` adds either, so a hot reload drops the old client. */
const schemaStamp = Object.entries(Prisma)
  .filter(([key]) => key === "ModelName" || key.endsWith("ScalarFieldEnum"))
  .flatMap(([, names]) => Object.values(names as Record<string, string>))
  .join(",");

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

/** True when a cached client predates the current schema, so it lacks a model. */
function isStale(client: PrismaClient) {
  return Object.values(Prisma.ModelName).some((name) => {
    const accessor = name.charAt(0).toLowerCase() + name.slice(1);
    return !(accessor in client);
  });
}

function getClient() {
  // In dev the client is cached on globalThis across hot reloads. After
  // `prisma generate` adds a model or a column, that cached client still
  // rejects the new field. Build a fresh one instead of failing until restart.
  const drifted = globalForPrisma.prismaSchema !== schemaStamp;
  if (globalForPrisma.prisma && process.env.NODE_ENV !== "production" && (isStale(globalForPrisma.prisma) || drifted)) {
    void globalForPrisma.prisma.$disconnect().catch(() => undefined);
    globalForPrisma.prisma = undefined;
  }
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createClient();
    globalForPrisma.prismaSchema = schemaStamp;
  }
  return globalForPrisma.prisma;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property, receiver) {
    const client = getClient();
    const value = Reflect.get(client, property, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
