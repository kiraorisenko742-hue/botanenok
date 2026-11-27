import net from "node:net";
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = resolve(root, ".env");

function loadDatabaseUrl() {
  if (!existsSync(envPath)) {
    console.error("Нет файла .env — скопируйте .env.example в .env");
    process.exit(1);
  }
  const text = readFileSync(envPath, "utf8");
  const match = text.match(/^DATABASE_URL=(.+)$/m);
  if (!match) {
    console.error("В .env не найден DATABASE_URL");
    process.exit(1);
  }
  let raw = match[1].trim();
  if (
    (raw.startsWith('"') && raw.endsWith('"')) ||
    (raw.startsWith("'") && raw.endsWith("'"))
  ) {
    raw = raw.slice(1, -1);
  }
  return raw;
}

function portFromUrl(url) {
  try {
    const u = new URL(url.replace(/^postgresql:\/\//, "http://"));
    return Number(u.port || 5432);
  } catch {
    return 5432;
  }
}

function checkPort(port) {
  return new Promise((resolvePromise) => {
    const socket = net.createConnection({ host: "127.0.0.1", port, timeout: 2000 });
    socket.on("connect", () => {
      socket.destroy();
      resolvePromise(true);
    });
    socket.on("error", () => resolvePromise(false));
    socket.on("timeout", () => {
      socket.destroy();
      resolvePromise(false);
    });
  });
}

const databaseUrl = loadDatabaseUrl();
const port = portFromUrl(databaseUrl);
const ok = await checkPort(port);

if (!ok) {
  console.error(
    `\nPostgreSQL не отвечает на localhost:${port}.\n` +
      `Docker не установлен? Запустите базу: npm run db:up\n` +
      `Затем проверьте порт: npx prisma dev ls и обновите DATABASE_URL в .env\n`,
  );
  process.exit(1);
}

console.log(`OK: база доступна на localhost:${port}`);