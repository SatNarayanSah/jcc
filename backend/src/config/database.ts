import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Client } from "pg";
import path from "path";

dotenv.config();

const dbName = process.env.DB_NAME || "nepal_cms";

export const ensureDatabaseExists = async () => {
  const client = new Client({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: "postgres", // Connect to default database
  });

  try {
    await client.connect();
    const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);
    if (res.rowCount === 0) {
      console.log(`Database "${dbName}" does not exist. Creating...`);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Database "${dbName}" created successfully.`);
    }
  } catch (error) {
    console.error("Error during database existence check:", error);
  } finally {
    await client.end();
  }
};

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: dbName,
  synchronize: true, // Auto migration (schema sync)
  logging: false,
  // Resolve relative to compiled location so it works in both:
  // - ts-node dev: backend/src/config -> backend/src/entities/*.ts
  // - node dist:   backend/dist/config -> backend/dist/entities/*.js
  entities: [path.join(__dirname, "..", "entities", "**", "*.{ts,js}")],
  migrations: [path.join(__dirname, "..", "migrations", "**", "*.{ts,js}")],
  subscribers: [],
});
