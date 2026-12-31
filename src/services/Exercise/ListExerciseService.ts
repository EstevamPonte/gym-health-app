import { exerciseRepository } from "../../repositories/ExerciseRepository";

class ListExerciseService {
  async execute(fileId: string) {
    return exerciseRepository.find({
      where: { file_reference: fileId },
      order: { created_at: "ASC" },
    });
  }
}

export { ListExerciseService };
