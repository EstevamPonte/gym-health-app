const API_URL = "http://localhost:3003";

const DEFAULT_USER = {
  name: "estevam",
  password: "123456",
  email: "usuario@example.com",
};

interface RequestOptions {
  method?: string;
  body?: unknown;
  cookie?: string;
}

async function dropAndCreateSchema() {
  await fetch(`${API_URL}/dropschema`, {
    method: "GET",
  });
}

function sendRequest(
  path: string,
  { method = "GET", body, cookie }: RequestOptions = {},
) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (cookie) {
    headers.cookie = cookie;
  }

  return fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function createLoggedUser() {
  await sendRequest("/user", { method: "POST", body: DEFAULT_USER });

  const { email, password } = DEFAULT_USER;
  const response = await sendRequest("/login", {
    method: "POST",
    body: { email, password },
  });
  const { user } = await response.json();
  const [cookie] = response.headers.get("set-cookie").split(";");

  return { user, cookie };
}

const coordinator = {
  dropAndCreateSchema,
  sendRequest,
  createLoggedUser,
};

export default coordinator;
