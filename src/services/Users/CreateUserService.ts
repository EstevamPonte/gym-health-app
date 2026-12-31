import { hash } from "bcryptjs";
import { instanceToPlain } from "class-transformer";
import { z } from "zod";
import { userRepository } from "../../repositories/UserRepository";

const PASSWORD_SALT_ROUNDS = 8;

const userSchema = z.object({
  name: z.string().min(2).max(100),
  password: z
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres")
    .max(100),
  email: z.email("Email invalido"),
});

type UserRequest = z.infer<typeof userSchema>;

class CreateUserService {
  async execute({ name, password, email }: UserRequest) {
    validateUser({ name, password, email });

    const existingUser = await userRepository.findOne({ where: { email } });

    if (existingUser) {
      throw new Error("Já existe um usuário com esse nome");
    }

    const user = userRepository.create({
      name,
      email,
      password: await hash(password, PASSWORD_SALT_ROUNDS),
    });

    await userRepository.save(user);

    return instanceToPlain(user);
  }
}

function validateUser(user: UserRequest) {
  if (!user.password) {
    throw new Error("Senha precisa ser informada");
  }

  const result = userSchema.safeParse(user);

  if (!result.success) {
    throw new Error(JSON.stringify(z.flattenError(result.error)));
  }
}

export { CreateUserService };
