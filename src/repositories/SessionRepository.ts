import { AppDataSource } from "../database/data-source";
import { Session } from "../entities/Session";

const sessionRepository = AppDataSource.getRepository(Session);

export { sessionRepository };
