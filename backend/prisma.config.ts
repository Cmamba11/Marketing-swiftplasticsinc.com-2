mport 'dotenv/config'; // Required to load .env variables
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Path to your schema file
  schema: './prisma/schema.prisma',
  
  // Database configuration
  datasource: {
    url: env("DATABASE_URL"),
  },
  
  // Optional: Migration settings
  migrations: {
    path: './prisma/migrations',
  },
});