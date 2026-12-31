import { Request, Response } from "express";
import { CreateCodeService } from "../../services/Code/CreateCodeService";

class CreateCodeController {
  async handle(request: Request, response: Response) {
    const createCodeService = new CreateCodeService();

    const user = await createCodeService.execute(request.user_id);

    return response.json(user)
  }
}

export {CreateCodeController}