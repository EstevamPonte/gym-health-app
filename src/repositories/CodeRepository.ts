import { AppDataSource } from "../database/data-source";
import { Code } from "../entities/Code";

const codeRepository = AppDataSource.getRepository(Code);

export { codeRepository };
