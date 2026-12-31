import { Request, Response } from "express";
import { AppDataSource } from "../../database/data-source";

class DropSchemaController {
  async handle(request: Request, response: Response) {
    try {
      await AppDataSource.query(
        "DROP SCHEMA public CASCADE; CREATE SCHEMA public;",
      );
      await AppDataSource.query("GRANT ALL ON SCHEMA public TO public;");
      await AppDataSource.runMigrations();

      return response.json({ message: "Migrations executed successfully" });
    } catch (error) {
      console.error(error);
      throw new Error("Não existe um usuário com esse código");
    }
  }
}

export { DropSchemaController };
