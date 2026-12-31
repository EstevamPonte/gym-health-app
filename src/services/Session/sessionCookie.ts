import { parseCookie, stringifySetCookie } from "cookie";
import { Request, Response } from "express";
import { SESSION_DURATION_IN_SECONDS } from "../../config/auth";

const SESSION_COOKIE_NAME = "session_id";

function getSessionToken(request: Request) {
  const cookies = parseCookie(request.headers.cookie ?? "");

  return cookies[SESSION_COOKIE_NAME];
}

function setSessionCookie(token: string, response: Response) {
  sendSessionCookie(response, token, SESSION_DURATION_IN_SECONDS);
}

function clearSessionCookie(response: Response) {
  sendSessionCookie(response, "invalid", -1);
}

function sendSessionCookie(response: Response, value: string, maxAge: number) {
  const sessionCookie = stringifySetCookie({
    name: SESSION_COOKIE_NAME,
    value,
    maxAge,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
  });

  response.setHeader("Set-Cookie", sessionCookie);
}

export { getSessionToken, setSessionCookie, clearSessionCookie };
