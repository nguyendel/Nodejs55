import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./generated/prisma/client.ts";
import { DATABASE_URL } from "../constant/app.constant.js";

console.log(process.env.DATABASE_URL); //mysql://root:12345@localhost:3306/nodejs55

const url = new URL(DATABASE_URL);
console.log(url);

const adapter = new PrismaMariaDb({
  host: url.hostname,
  user: url.username,
  password: url.password,
  database: url.pathname.substring(1),
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

// Testing the connection
try {
  await prisma.$queryRaw`SELECT 1+1 AS result`;
  console.log('[PRISMA] Connection has been established successfully.');
} catch (error) {
  console.error('[PRISMA] Unable to connect to the database:', error);
}

// prisma.$connect
export { prisma };