import { instanceToPlain } from "class-transformer";
import { Random } from "random-js";
import { codeRepository } from "../../repositories/CodeRepository";
import { userRepository } from "../../repositories/UserRepository";

const MIN_CODE_NUMBER = 9999999;
const MAX_CODE_NUMBER = 99999999;

class CreateCodeService {
  async execute(userId: string) {
    const user = await userRepository.findOne({
      where: { id: userId },
      relations: { codeReference: true },
    });

    const code = user.codeReference ?? codeRepository.create();
    code.codeNumber = generateCodeNumber();
    await codeRepository.save(code);

    user.codeReference = code;
    await userRepository.save(user);

    return instanceToPlain(user);
  }
}

function generateCodeNumber() {
  return new Random().integer(MIN_CODE_NUMBER, MAX_CODE_NUMBER);
}

export { CreateCodeService };
