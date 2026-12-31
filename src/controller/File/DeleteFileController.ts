import { Request, Response } from "express";
import { DeleteFileService } from "../../services/File/DeleteFileService";

class DeleteFileController {
  async handle(request: Request, response: Response) {
    const fileId = String(request.params.fileID);

    const deleteFileService = new DeleteFileService();
    const deletedFile = await deleteFileService.execute(fileId);

    return response.json(deletedFile);
  }
}

export { DeleteFileController };
