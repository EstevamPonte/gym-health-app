import { compare } from "bcryptjs";
import { userRepository } from "../../repositories/UserRepository";

interface IDeleteUserRequest {
  userId: string;
  password: string;
}

class DeleteUserService {
  async execute({ userId, password }: IDeleteUserRequest) {
    if (!password) {
      throw new Error("Senha precisa ser informada");
    }

    const user = await userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error("Usuário não existe");
    }

    const passwordMatches = await compare(password, user.password);

    if (!passwordMatches) {
      throw new Error("Senha está incorreto");
    }

    await userRepository.delete(user.id);

    return { success: true, message: "Usuário deletado com sucesso" };
  }
}

export { DeleteUserService };
