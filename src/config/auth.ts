import { getRequiredVariable } from "./environment";

const JWT_SECRET = getRequiredVariable("JWT_SECRET");

const THIRTY_DAYS_IN_SECONDS = 60 * 60 * 24 * 30;
const SESSION_DURATION_IN_SECONDS = THIRTY_DAYS_IN_SECONDS;

function getSessionExpirationDate() {
  return new Date(Date.now() + SESSION_DURATION_IN_SECONDS * 1000);
}

export { JWT_SECRET, SESSION_DURATION_IN_SECONDS, getSessionExpirationDate };
