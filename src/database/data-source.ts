import "reflect-metadata";
import path from "node:path";
import { DataSource } from "typeorm";
import { getRequiredVariable } from "../config/environment";
import { Code } from "../entities/Code";
import { Exercise } from "../entities/Exercise";
import { File } from "../entities/File";
import { Session } from "../entities/Session";
import { Suggestions } from "../entities/Suggestions";
import { User } from "../entities/User";

const isProduction = process.env.NODE_ENV === "production";

const AppDataSource = new DataSource({
  type: "postgres",
  url: getRequiredVariable("DATABASE_URL"),
  ssl: isProduction ? { rejectUnauthorized: false } : false,
  entities: [Code, Exercise, File, Session, Suggestions, User],
  migrations: [path.join(__dirname, "migrations", "*.js")],
});

export { AppDataSource };
