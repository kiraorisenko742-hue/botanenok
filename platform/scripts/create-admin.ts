import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { PrismaClient } from "@prisma/client";

import { hashPassword } from "../lib/password";

const prisma = new PrismaClient();

async function main() {
  const rl = createInterface({ input, output });

  try {
    const email = (await rl.question("Email администратора: ")).trim().toLowerCase();
    const firstName = (await rl.question("Имя: ")).trim();
    const lastName = (await rl.question("Фамилия: ")).trim();
    const password = await rl.question("Пароль (мин. 8 символов): ");

    if (!email || !firstName || !lastName || password.length < 8) {
      console.error("Заполните все поля. Пароль — не короче 8 символов.");
      process.exitCode = 1;
      return;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      console.error("Пользователь с таким email уже существует.");
      process.exitCode = 1;
      return;
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        role: "ADMIN",
        email,
        firstName,
        lastName,
        passwordHash,
        status: "ACTIVE",
      },
    });

    console.log(`Администратор создан. ID в системе: ${user.id}, publicId: ${user.publicId}`);
    console.log("Вход: admin.localhost:3000/login (локально)");
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

void main();