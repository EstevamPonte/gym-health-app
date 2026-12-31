import { EntityManager } from "typeorm";
import { z } from "zod";
import { AppDataSource } from "../../database/data-source";
import { Exercise } from "../../entities/Exercise";
import { File } from "../../entities/File";
import { ImportedFile, importFilesSchema } from "./importFilesSchema";

interface IImportFilesRequest {
  userId: string;
  content: unknown;
}

class ImportFilesService {
  async execute({ userId, content }: IImportFilesRequest) {
    const importedFiles = validateContent(content);

    return AppDataSource.transaction((manager) =>
      saveFiles(manager, userId, importedFiles),
    );
  }
}

function validateContent(content: unknown) {
  const result = importFilesSchema.safeParse(content, {
    error: z.locales.pt().localeError,
  });

  if (!result.success) {
    throw new Error(formatValidationError(result.error));
  }

  return result.data.files;
}

function formatValidationError(error: z.ZodError) {
  return error.issues
    .map(({ path, message }) =>
      path.length > 0 ? `${z.core.toDotPath(path)}: ${message}` : message,
    )
    .join("; ");
}

async function saveFiles(
  manager: EntityManager,
  userId: string,
  importedFiles: ImportedFile[],
) {
  const importDate = await getDatabaseDate(manager);
  const savedFiles = [];

  for (const [index, { name, exercises }] of importedFiles.entries()) {
    const file = await manager.save(
      manager.create(File, {
        name,
        user_reference: userId,
        created_at: addMilliseconds(importDate, index),
      }),
    );

    // As listagens ordenam por created_at, e o banco usaria a mesma data para
    // tudo na transação. Datas em sequência mantêm a ordem do JSON.
    const savedExercises = await manager.save(
      exercises.map((exercise, position) =>
        manager.create(Exercise, {
          ...exercise,
          file_reference: file.id,
          created_at: addMilliseconds(importDate, position),
        }),
      ),
    );

    savedFiles.push({ ...file, exercises: savedExercises });
  }

  return savedFiles;
}

// As outras rotas usam a data do banco, que pode estar em outro fuso horário.
async function getDatabaseDate(manager: EntityManager): Promise<Date> {
  const [{ date }] = await manager.query("SELECT now()::timestamp AS date");

  return date;
}

function addMilliseconds(date: Date, milliseconds: number) {
  return new Date(date.getTime() + milliseconds);
}

export { ImportFilesService };
