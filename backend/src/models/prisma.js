import { PrismaClient } from "@prisma/client";

// Singleton pattern to avoid multiple Prisma Client instances in development
const prisma = new PrismaClient();

export default prisma;
