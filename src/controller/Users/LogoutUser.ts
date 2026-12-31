import { Request, Response } from "express";
import {
  clearSessionCookie,
  getCookie,
} from "../../services/Users/AuthenticateUserService";

class LogoutUser {
  async handle(request: Request, response: Response) {
    clearSessionCookie(response);

    const cookie = getCookie(request.headers.cookie);
    const token = cookie.session_id;

    return response.json({ message: "Deslogou" });
  }
}

export { LogoutUser };
