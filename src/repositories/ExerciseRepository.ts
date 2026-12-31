import { AppDataSource } from "../database/data-source";
import { Exercise } from "../entities/Exercise";

const exerciseRepository = AppDataSource.getRepository(Exercise);

export { exerciseRepository };
