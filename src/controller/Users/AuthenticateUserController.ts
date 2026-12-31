import { Request, Response } from "express";
import { CreateSessionService } from "../../services/Session/CreateSessionService";
import { setSessionCookie } from "../../services/Session/sessionCookie";
import { AuthenticateUserService } from "../../services/Users/AuthenticateUserService";

class AuthenticateUserController {
  async handle(request: Request, response: Response) {
    const { email, password } = request.body;

    const authenticateUserService = new AuthenticateUserService();
    const createSessionService = new CreateSessionService();

    const { user, token } = await authenticateUserService.execute({
      email,
      password,
    });

    await createSessionService.execute({ token, userId: user.id });

    setSessionCookie(token, response);

    return response.json({ user, token });
  }
}

export { AuthenticateUserController };
