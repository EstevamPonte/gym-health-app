import { fileRepository } from "../../repositories/FileRepository";

class ListFileServices {
  async execute(userId: string) {
    return fileRepository.find({ where: { user_reference: userId } });
  }
}

export { ListFileServices };
