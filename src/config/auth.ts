const JWT_SECRET = "51dfd5bda8356ced09e100a297586a3d";

const THIRTY_DAYS_IN_SECONDS = 60 * 60 * 24 * 30;
const SESSION_DURATION_IN_SECONDS = THIRTY_DAYS_IN_SECONDS;

function getSessionExpirationDate() {
  return new Date(Date.now() + SESSION_DURATION_IN_SECONDS * 1000);
}

export { JWT_SECRET, SESSION_DURATION_IN_SECONDS, getSessionExpirationDate };
