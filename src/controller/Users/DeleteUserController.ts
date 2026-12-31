import { Request, Response } from "express";
import { DeleteUserService } from "../../services/Users/DeleteUserService";

class DeleteUserController {
  async handle(request: Request, response: Response) {
    const { password } = request.body;

    const deleteUserService = new DeleteUserService();
    const result = await deleteUserService.execute({
      userId: request.user_id,
      password,
    });

    return response.json(result);
  }
}

export { DeleteUserController };
