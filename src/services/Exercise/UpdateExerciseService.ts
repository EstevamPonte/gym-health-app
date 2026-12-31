import { exerciseRepository } from "../../repositories/ExerciseRepository";

interface IUpdateExerciseRequest {
  id: string;
  name: string;
  repetition: string;
  comments: string;
  rest: string;
  weight: number;
  file_reference: string;
}

class UpdateExerciseService {
  async execute(exercise: IUpdateExerciseRequest) {
    return exerciseRepository.save(exercise);
  }
}

export { UpdateExerciseService };
