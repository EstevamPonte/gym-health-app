import { exerciseRepository } from "../../repositories/ExerciseRepository";
import { fileRepository } from "../../repositories/FileRepository";

interface ICreateExerciseRequest {
  name: string;
  fileId: string;
  repetition: string;
  comments: string;
  rest: string;
  weight: number;
}

class CreateExerciseService {
  async execute({ fileId, ...exerciseData }: ICreateExerciseRequest) {
    const file = fileId
      ? await fileRepository.findOne({ where: { id: fileId } })
      : null;

    if (!file) {
      throw new Error("A ficha não existe");
    }

    const exercise = exerciseRepository.create({
      ...exerciseData,
      fileReference: file,
    });

    return exerciseRepository.save(exercise);
  }
}

export { CreateExerciseService };
