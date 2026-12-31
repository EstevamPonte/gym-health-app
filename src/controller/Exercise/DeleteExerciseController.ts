import { Request, Response } from "express";
import { DeleteExerciseService } from "../../services/Exercise/DeleteExerciseService";

class DeleteExerciseController {
  async handle(request: Request, response: Response) {
    // O parâmetro da rota se chama fileId, mas contém o id do exercício.
    const exerciseId = String(request.params.fileId);

    const deleteExerciseService = new DeleteExerciseService();
    const deletedExercise = await deleteExerciseService.execute(exerciseId);

    return response.json(deletedExercise);
  }
}

export { DeleteExerciseController };
