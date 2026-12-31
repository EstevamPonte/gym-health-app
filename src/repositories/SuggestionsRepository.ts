import { AppDataSource } from "../database/data-source";
import { Suggestions } from "../entities/Suggestions";

const suggestionsRepository = AppDataSource.getRepository(Suggestions);

export { suggestionsRepository };
