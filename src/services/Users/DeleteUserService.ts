import { compare } from "bcryptjs";
import { userRepository } from "../../repositories/UserRepository";

interface IDeleteUserRequest {
  name: string;
  password: string;
}

class DeleteUserService {
  async execute({ name, password }: IDeleteUserRequest) {
    const user = await userRepository.findOne({ where: { name } });

    if (!user) {
      throw new Error("Email/Senha está incorreto");
    }

    const passwordMatches = await compare(password, user.password);

    if (!passwordMatches) {
      throw new Error("Senha está incorreto");
    }

    await userRepository.delete({ name });

    return { success: true, message: "Usuário deletado com sucesso" };
  }
}

export { DeleteUserService };
