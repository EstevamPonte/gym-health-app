import { Request, Response } from "express";
import { ImportFilesService } from "../../services/File/ImportFilesService";

class ImportFilesController {
  async handle(request: Request, response: Response) {
    const importFilesService = new ImportFilesService();

    const files = await importFilesService.execute({
      userId: request.user_id,
      content: request.body,
    });

    return response.json(files);
  }
}

export { ImportFilesController };
