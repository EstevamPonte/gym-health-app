import dotenv from "dotenv";

dotenv.config({ quiet: true });

function getRequiredVariable(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`A variável de ambiente ${name} não foi definida`);
  }

  return value;
}

export { getRequiredVariable };
