import { instanceToPlain } from "class-transformer";
import { getSessionExpirationDate } from "../../config/auth";
import { sessionRepository } from "../../repositories/SessionRepository";
import { userRepository } from "../../repositories/UserRepository";

interface ISessionRequest {
  token: string;
  userId: string;
}

class CreateSessionService {
  async execute({ token, userId }: ISessionRequest) {
    const existingSession = await sessionRepository.findOne({
      where: { token },
    });

    if (existingSession) {
      throw new Error("Já existe uma session com esse usuário");
    }

    const user = await userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error("Usuário não existe");
    }

    const session = sessionRepository.create({
      token,
      userReference: user,
      expires_at: getSessionExpirationDate(),
    });

    await sessionRepository.save(session);

    return instanceToPlain(session);
  }
}

export { CreateSessionService };
