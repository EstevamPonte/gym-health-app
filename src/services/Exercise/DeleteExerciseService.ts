import { exerciseRepository } from "../../repositories/ExerciseRepository";

class DeleteExerciseService {
  async execute(exerciseId: string) {
    const exercise = await exerciseRepository.findOne({
      where: { id: exerciseId },
    });

    if (!exercise) {
      throw new Error("O exercicio não existe");
    }

    await exerciseRepository.delete(exerciseId);

    return { deletedID: exerciseId };
  }
}

export { DeleteExerciseService };
