import { AppDataSource } from "../database/data-source";
import { File } from "../entities/File";

const fileRepository = AppDataSource.getRepository(File);

export { fileRepository };
