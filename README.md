# Gym Health

API REST de fichas de treino. Cada usuário cria suas fichas e cadastra exercícios nelas. Feita com Express, TypeORM e Postgres, em TypeScript.

## Como rodar

Você precisa do Node (versão indicada no `.nvmrc`), do Yarn e do Docker aberto.

```
yarn install
cp .env.example .env
yarn dev
```

O `yarn dev` sobe o banco, aplica as migrations e inicia o servidor em `http://localhost:3003`.

Para rodar os testes, deixe o servidor ligado e use outro terminal. **Os testes apagam o banco local.**

```
yarn test run
```

## Importar fichas e exercícios

`POST /importFiles`

Cria, de uma vez, várias fichas com seus exercícios para o usuário logado.

- Exige login: envie o cookie `session_id`, recebido em `/login`.
- Envie o cabeçalho `Content-Type: application/json`.
- O corpo pode ter até 100 KB.

### Exemplo

```json
{
  "files": [
    {
      "name": "Treino A",
      "exercises": [
        {
          "name": "Supino reto",
          "repetition": "3x10",
          "weight": 40.5,
          "rest": "60s",
          "comments": "Descer devagar"
        },
        {
          "name": "Flexão",
          "repetition": "3x15",
          "weight": 0,
          "rest": "45s",
          "comments": ""
        }
      ]
    },
    {
      "name": "Treino B",
      "exercises": []
    }
  ]
}
```

### Especificação do JSON

Todos os campos são obrigatórios, e nenhum aceita `null`. Campos que não estão nas tabelas abaixo são recusados.

**Raiz**

| Campo | Tipo | Regra |
|---|---|---|
| `files` | lista de fichas | Ao menos uma ficha |

**Ficha** (tabela `file`)

| Campo | Tipo | Coluna no banco | Regra |
|---|---|---|---|
| `name` | texto | `name` (`varchar`) | Pode ser vazio (`""`) |
| `exercises` | lista de exercícios | tabela `exercise` | Pode ser vazia (`[]`) |

**Exercício** (tabela `exercise`)

| Campo | Tipo | Coluna no banco | Regra |
|---|---|---|---|
| `name` | texto | `name` (`varchar`) | Pode ser vazio (`""`) |
| `repetition` | texto | `repetition` (`varchar`) | Pode ser vazio. Use `"10"`, não `10` |
| `weight` | número | `weight` (`float`) | Aceita decimais com ponto. Use `40.5`, não `"40.5"` |
| `rest` | texto | `rest` (`varchar`) | Pode ser vazio. Use `"60"`, não `60` |
| `comments` | texto | `comments` (`varchar`) | Pode ser vazio (`""`) |

**Não envie** estes campos, que são preenchidos pelo servidor: `id`, `user_reference`, `file_reference`, `created_at` e `updated_at`.

### Comportamento

- **Tudo ou nada:** se houver qualquer erro, nenhuma ficha é salva.
- **Ordem:** `/listExercise` devolve os exercícios na ordem do JSON.
- **Repetição:** importar o mesmo JSON de novo cria novas fichas. As existentes não são alteradas.

### Respostas

| Status | Quando | Corpo |
|---|---|---|
| 200 | Importação concluída | Lista das fichas criadas, cada uma com seus `exercises` |
| 400 | JSON inválido, fora da especificação ou grande demais | `{ "error": "mensagem" }` |
| 401 | Sem sessão válida | Vazio |

Quando o JSON está fora da especificação, a mensagem indica onde está o problema. A contagem das listas começa em 0. Havendo mais de um erro, eles vêm separados por `; `.

```json
{
  "error": "files[0].exercises[1].weight: Entrada inválida: esperava um número, recebeu um texto"
}
```
