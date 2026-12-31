import { instanceToPlain } from "class-transformer";
import { fileRepository } from "../../repositories/FileRepository";
import { userRepository } from "../../repositories/UserRepository";

interface ICreateFileRequest {
  name: string;
  userId: string;
}

class CreateFileService {
  async execute({ name, userId }: ICreateFileRequest) {
    const user = await userRepository.findOne({ where: { id: userId } });

    const file = fileRepository.create({ name, userReference: user });
    await fileRepository.save(file);

    return instanceToPlain(file);
  }
}

export { CreateFileService };
