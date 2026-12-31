import "reflect-metadata";
import path from "node:path";
import dotenv from "dotenv";
import { DataSource } from "typeorm";
import { Code } from "../entities/Code";
import { Exercise } from "../entities/Exercise";
import { File } from "../entities/File";
import { Session } from "../entities/Session";
import { Suggestions } from "../entities/Suggestions";
import { User } from "../entities/User";

dotenv.config({ quiet: true });

const isProduction = process.env.NODE_ENV === "production";

const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  ssl: isProduction ? { rejectUnauthorized: false } : false,
  entities: [Code, Exercise, File, Session, Suggestions, User],
  migrations: [path.join(__dirname, "migrations", "*.js")],
});

export { AppDataSource };
