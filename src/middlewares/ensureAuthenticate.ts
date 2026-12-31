import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { getCookie } from "../services/Users/AuthenticateUserService";
import { SessionRepositories } from "../repositories/SessionRepositories";
import { getCustomRepository } from "typeorm";
import { EXPIRATIONS_IN_MILLISECONDS } from "../services/Session/CreateSessionService";

interface IPayload {
  sub: string;
}

async function ensureAuthenticate(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  if (!request.headers.cookie) {
    return response.status(401).end();
  }

  const sessionRepositories = getCustomRepository(SessionRepositories);

  const cookie = getCookie(request.headers.cookie);
  const token = cookie.session_id;

  const sessionAlreadyExists = await sessionRepositories.findOne({
    token,
  });

  if (!sessionAlreadyExists) {
    return response.status(401).end();
  } else {
    // update expires_at to extend the session

    if (sessionAlreadyExists.expires_at < new Date()) {
      return response.status(401).end();
    }

    sessionAlreadyExists.expires_at = new Date(
      Date.now() + EXPIRATIONS_IN_MILLISECONDS,
    );

    await sessionRepositories.save(sessionAlreadyExists);
  }

  console.log("Token from cookie 2:", sessionAlreadyExists);

  try {
    const { sub } = verify(
      token,
      "51dfd5bda8356ced09e100a297586a3d",
    ) as IPayload;

    request.user_id = sub;

    return next();
  } catch (error) {
    return response.status(401).end();
  }
}

export { ensureAuthenticate };
