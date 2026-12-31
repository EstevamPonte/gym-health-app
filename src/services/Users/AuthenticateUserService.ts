import { compare } from "bcryptjs";
import { instanceToPlain } from "class-transformer";
import { sign } from "jsonwebtoken";
import { JWT_SECRET } from "../../config/auth";
import { userRepository } from "../../repositories/UserRepository";

const INVALID_CREDENTIALS_MESSAGE = "Email/Senha está incorreto";

interface IAuthenticateRequest {
  email: string;
  password: string;
}

class AuthenticateUserService {
  async execute({ email, password }: IAuthenticateRequest) {
    if (!email || !password) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE);
    }

    const user = await userRepository.findOne({
      where: { email },
      relations: { codeReference: true },
    });

    if (!user) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE);
    }

    const passwordMatches = await compare(password, user.password);

    if (!passwordMatches) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE);
    }

    const token = sign({ email: user.email }, JWT_SECRET, { subject: user.id });

    return { user: instanceToPlain(user), token };
  }
}

export { AuthenticateUserService };
