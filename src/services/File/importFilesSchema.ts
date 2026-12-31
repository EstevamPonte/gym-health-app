import { z } from "zod";

// Aceita só os campos das tabelas "file" e "exercise" que o cliente preenche.
// Ao mudar este formato, atualize a especificação no README.md.
const exerciseSchema = z.strictObject({
  name: z.string(),
  repetition: z.string(),
  weight: z.number(),
  rest: z.string(),
  comments: z.string(),
});

const fileSchema = z.strictObject({
  name: z.string(),
  exercises: z.array(exerciseSchema),
});

const importFilesSchema = z.strictObject({
  files: z.array(fileSchema).min(1, "Envie ao menos uma ficha"),
});

type ImportedFile = z.infer<typeof fileSchema>;

export { importFilesSchema, ImportedFile };
