import { Request, Response } from "express";
import { CreateFileService } from "../../services/File/CreateFileService";

class CreateFileController {
  async handle(request: Request, response: Response) {
    const createFileService = new CreateFileService();
    const {name} = request.body

    const file = await createFileService.execute({name: name, userId: request.user_id});

    return response.json(file)
  }
}

export {CreateFileController}