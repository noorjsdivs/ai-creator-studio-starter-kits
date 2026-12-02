import "dotenv/config";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/prisma";

// pnpm db:seed — a demo account to sign in with.
const email = "demo@example.com";
const password = "DemoStudio123!";

async function main() {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) await auth.api.signUpEmail({ body: { email, password, name: "Demo Creator" } });
  await prisma.user.update({ where: { email }, data: { emailVerified: true } });
  console.log(`Demo ready: ${email} / ${password}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
