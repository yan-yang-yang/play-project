interface AppEnvironment {
  NODE_ENV: "development" | "test" | "production";
  PORT: number;
  DATABASE_URL: string;
  REDIS_URL?: string;
  JWT_SECRET: string;
  CORS_ORIGINS: string;
  [key: string]: unknown;
}

const allowedEnvironments = new Set(["development", "test", "production"]);

export function validateEnvironment(config: Record<string, unknown>): AppEnvironment {
  const nodeEnv = String(config.NODE_ENV || "development");
  const databaseUrl = String(config.DATABASE_URL || "").trim();
  const jwtSecret = String(config.JWT_SECRET || "").trim();
  const port = Number(config.PORT || 3000);

  if (!allowedEnvironments.has(nodeEnv)) {
    throw new Error("NODE_ENV must be development, test, or production");
  }

  if (!databaseUrl.startsWith("postgresql://") && !databaseUrl.startsWith("postgres://")) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection URL");
  }

  if (jwtSecret.length < 16) {
    throw new Error("JWT_SECRET must contain at least 16 characters");
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port");
  }

  return {
    ...config,
    NODE_ENV: nodeEnv as AppEnvironment["NODE_ENV"],
    PORT: port,
    DATABASE_URL: databaseUrl,
    REDIS_URL: config.REDIS_URL ? String(config.REDIS_URL) : undefined,
    JWT_SECRET: jwtSecret,
    CORS_ORIGINS: String(config.CORS_ORIGINS || "http://localhost:5173")
  };
}
