import { instanceToPlain } from "class-transformer";
import { sign } from "jsonwebtoken";
import { JWT_SECRET } from "../../config/auth";
import { userRepository } from "../../repositories/UserRepository";

const INVALID_CODE_MESSAGE = "Não existe um usuário com esse código";

class AuthenticateUserWithCodeService {
  async execute(codeNumber: number) {
    if (typeof codeNumber !== "number") {
      throw new Error(INVALID_CODE_MESSAGE);
    }

    const user = await userRepository.findOne({
      where: { codeReference: { codeNumber } },
      relations: { codeReference: true },
    });

    if (!user) {
      throw new Error(INVALID_CODE_MESSAGE);
    }

    const token = sign({ name: user.name, code: true }, JWT_SECRET, {
      subject: user.id,
    });

    return { ...instanceToPlain(user), token, code: true };
  }
}

export { AuthenticateUserWithCodeService };
