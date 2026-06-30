import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

interface DatabaseInfo {
  database: string;
  user: string;
  serverAddress: string | null;
  serverPort: number | null;
  version: string;
}

async function checkDatabase() {
  const connectionString = process.env.DATABASE_URL?.trim();

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (
    !connectionString.startsWith("postgresql://") &&
    !connectionString.startsWith("postgres://")
  ) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection URL");
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString })
  });

  try {
    const [databaseInfo] = await prisma.$queryRaw<DatabaseInfo[]>`
      SELECT
        current_database() AS "database",
        current_user AS "user",
        inet_server_addr()::text AS "serverAddress",
        inet_server_port() AS "serverPort",
        current_setting('server_version') AS "version"
    `;

    if (!databaseInfo) {
      throw new Error("Database check returned no result");
    }

    console.log("Database connection succeeded");
    console.table([databaseInfo]);
  } finally {
    await prisma.$disconnect();
  }
}

checkDatabase().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Database connection failed: ${message}`);
  process.exitCode = 1;
});
