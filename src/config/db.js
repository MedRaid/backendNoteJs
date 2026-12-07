import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV !== "production"
      ? ["query", "error", "warn"]
      : ["error"],
});

const connectDb = async () => {
  try {
    await prisma.$connect();
    console.log("DB connected via Prisma ");
  } catch (error) {
    console.error("Database connecion error", error);
    process.exit(1);
  }
};
const disConnectDb = async () => {
  await prisma.$disconnect();
};

export { prisma, connectDb, disConnectDb };
