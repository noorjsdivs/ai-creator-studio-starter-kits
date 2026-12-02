#!/usr/bin/env node
// One-command local setup for the AI Creator Studio foundation starter kit.
//
//   pnpm install
//   pnpm run setup            # .env + secrets, Postgres in Docker, migrations, demo account
//   pnpm run setup --no-docker   # you already run Postgres yourself (DATABASE_URL in .env)
//
// Safe to run again: it never overwrites values you already filled in.
import { execSync, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import net from "node:net";

const args = new Set(process.argv.slice(2));
const useDocker = !args.has("--no-docker");
const ok = (m) => console.log(`\x1b[32m✔\x1b[0m ${m}`);
const info = (m) => console.log(`\x1b[36mℹ\x1b[0m ${m}`);
const fail = (m) => { console.error(`\x1b[31m✖\x1b[0m ${m}`); process.exit(1); };
const has = (cmd) => spawnSync(cmd, ["--version"], { stdio: "ignore", shell: process.platform === "win32" }).status === 0;
const run = (cmd) => execSync(cmd, { stdio: "inherit" });

console.log("\nAI Creator Studio foundation · setup\n");

// 1. Tools
const major = Number(process.versions.node.split(".")[0]);
if (major < 22) fail(`Node.js 22 or newer is required (you have ${process.versions.node}). https://nodejs.org`);
ok(`Node.js ${process.versions.node}`);
if (!existsSync("node_modules")) fail("Dependencies are missing. Run `pnpm install` first, then `pnpm run setup`.");

// 2. .env with generated secrets
if (!existsSync(".env")) {
  copyFileSync(".env.example", ".env");
  ok("Created .env from .env.example");
} else {
  info(".env already exists, keeping your values");
}
let env = readFileSync(".env", "utf8");
const fill = (key, value) => {
  const re = new RegExp(`^${key}=("?)("?)$`, "m");
  if (re.test(env)) { env = env.replace(re, `${key}="${value}"`); ok(`Generated ${key}`); }
};
fill("BETTER_AUTH_SECRET", randomBytes(32).toString("base64"));
writeFileSync(".env", env);

const value = (key) => (env.match(new RegExp(`^${key}="?([^"\\n]*)"?$`, "m")) ?? [])[1] ?? "";
const dbUrl = value("DATABASE_URL");
if (!dbUrl) fail("DATABASE_URL is empty in .env.");

// 3. Postgres
const portOf = (url) => Number((url.match(/@[^/:]+:(\d+)\//) ?? [])[1] ?? 5432);
const portBusy = (port) => new Promise((resolve) => {
  const s = net.connect({ host: "127.0.0.1", port }, () => { s.destroy(); resolve(true); });
  s.on("error", () => resolve(false));
  s.setTimeout(1500, () => { s.destroy(); resolve(false); });
});
if (useDocker) {
  if (!has("docker")) fail("Docker is not installed or not running. Install Docker Desktop (https://www.docker.com/products/docker-desktop/), or run `pnpm run setup --no-docker` with your own Postgres in DATABASE_URL.");
  // Another Postgres on the same port would silently receive the migrations instead of ours.
  const port = portOf(dbUrl);
  const ours = spawnSync("docker", ["compose", "ps", "--status", "running", "-q", "postgres"], { encoding: "utf8" }).stdout?.trim();
  if (!ours && (await portBusy(port))) {
    fail(`Port ${port} is already in use (another Postgres?). Stop it, or change the port in docker-compose.yml and DATABASE_URL (see docs/troubleshooting.md), or use that server with \`pnpm run setup --no-docker\`.`);
  }
  info("Starting Postgres with Docker Compose…");
  try { run("docker compose up -d --wait postgres"); } catch { fail("Docker Compose could not start Postgres. Is port 5432 free? See docs/troubleshooting.md."); }
  ok(`Postgres is up on localhost:${port}`);
} else {
  info("Skipping Docker: using the database in DATABASE_URL");
}

// 4. Schema and demo data
info("Applying database migrations…");
try { run("pnpm exec prisma migrate deploy"); } catch { fail("Migrations failed. Check DATABASE_URL in .env and that the database is reachable."); }
ok("Database schema is ready");
info("Seeding the demo account…");
try { run("pnpm db:seed"); } catch { fail("Seeding failed. See the error above and docs/troubleshooting.md."); }
ok("Demo account ready");

// 5. What's next
console.log(`
Done. Start the app:

  pnpm dev        →  http://localhost:3000

Demo login:  demo@example.com  /  DemoStudio123!
`);
