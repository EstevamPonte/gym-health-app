import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { JWT_SECRET, getSessionExpirationDate } from "../config/auth";
import { sessionRepository } from "../repositories/SessionRepository";
import { getSessionToken } from "../services/Session/sessionCookie";

async function ensureAuthenticate(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const token = getSessionToken(request);

  if (!token) {
    return response.status(401).end();
  }

  const session = await sessionRepository.findOne({ where: { token } });
  const isSessionActive = session && session.expires_at >= new Date();

  if (!isSessionActive) {
    return response.status(401).end();
  }

  try {
    const { sub } = verify(token, JWT_SECRET);

    request.user_id = String(sub);
  } catch {
    return response.status(401).end();
  }

  session.expires_at = getSessionExpirationDate();
  await sessionRepository.save(session);

  return next();
}

export { ensureAuthenticate };
