import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { AppDataSource } from "./database/data-source";
import { router } from "./routes";

const DEFAULT_PORT = 3003;

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000", // URL exata do seu front-end
    credentials: true,
  }),
);

app.use(express.json());
app.use(useEmptyBodyByDefault);
app.use(router);
app.use(handleError);

// No Express 5, request.body é undefined quando a requisição não envia um corpo.
function useEmptyBodyByDefault(
  request: Request,
  _response: Response,
  next: NextFunction,
) {
  request.body ??= {};

  return next();
}

// O Express só reconhece um tratador de erros se ele tiver os quatro parâmetros.
function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  if (error instanceof Error) {
    return response.status(400).json({
      error: error.message,
    });
  }

  return response.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
}

async function startServer() {
  await AppDataSource.initialize();

  app.listen(process.env.PORT || DEFAULT_PORT, (error) => {
    if (error) {
      throw error;
    }

    console.log("Server is running");
  });
}

startServer().catch((error) => {
  console.error("Failed to start the server:", error);
  process.exit(1);
});
