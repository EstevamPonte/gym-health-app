# CLAUDE.md

API REST de fichas de treino: usuários criam fichas (`File`) e cadastram exercícios (`Exercise`) nelas. Feita com Express, TypeORM e Postgres, em TypeScript. Usa Yarn.

## Comandos

- `yarn dev`: sobe o Postgres no Docker, compila, roda as migrations e inicia o servidor com recarga automática.
- `yarn typecheck`: verifica os tipos, inclusive os dos testes, sem gerar arquivos.
- `yarn build`: recria a pasta `build`. Não roda migrations.
- `yarn run-migrations`: aplica as migrations a partir de `build`, então exige `yarn build` antes.
- `yarn typeorm migration:create src/database/migrations/nomeDaMigration`: cria uma migration vazia.
- `yarn test run`: roda os testes uma vez. Aceita um caminho, como `yarn test run src/test/user`.

## Testes

- Fazem requisições HTTP reais, então o servidor precisa estar rodando (`yarn dev` em outro terminal).
- **Apagam o banco configurado no `.env`**: cada arquivo chama `/dropschema`, que só funciona com `NODE_ENV=development`.
- Use as funções de `src/test/coordinator.ts` para enviar requisições e criar um usuário logado.

## Arquitetura

O fluxo é `routes.ts` → `controller` → `service` → `repository`.

- **Controller:** lê a requisição, chama o service e devolve o JSON.
- **Service:** contém as regras de negócio, em uma classe com o método `execute`.
- **Repository:** exporta `AppDataSource.getRepository(Entidade)`.

Erros lançados em qualquer camada chegam ao tratador em `server.ts`, que responde 400 com `{ "error": mensagem }`. Não é preciso usar `try/catch` nos controllers.

### Autenticação

O login gera um JWT, salvo na tabela `session` e enviado no cookie `session_id`. O middleware `ensureAuthenticate` valida a sessão, renova sua validade e preenche `request.user_id`. Identifique o usuário sempre por `request.user_id`, nunca por dados enviados na requisição.

### Variáveis de ambiente

Leia as obrigatórias com `getRequiredVariable`, de `src/config/environment.ts`, que impede o servidor de iniciar se faltar alguma. Nunca escreva segredos no código.

## Cuidados com o TypeORM

- Toda entidade nova precisa entrar na lista `entities` de `src/database/data-source.ts`.
- Colunas decimais precisam de `@Column("float")`. Só com `@Column()`, um `number` é tratado como inteiro e perde as casas decimais.
- Buscar com `undefined` ou `null` no `where` lança erro. Valide os valores antes.
- O esquema do banco vem só das migrations. Mudar uma entidade não altera o banco.
- Não edite migrations existentes; crie uma nova.
- As entidades dependem de `emitDecoratorMetadata`. Ferramentas baseadas em esbuild, como `tsx`, não geram esses metadados.

## Estilo de código

- Siga o Clean Code: o código deve ser fácil de entender para uma pessoa.
- Use nomes descritivos e funções curtas, com uma tarefa cada. Trate os erros primeiro, com `return` ou `throw` cedo.
- Não crie camadas ou abstrações sem necessidade.
- Comente só para explicar um porquê, não o que o código faz.
- Nomes no código em inglês; mensagens para o usuário, comentários e commits em português.
- Rotas, campos do JSON e mensagens de erro são usados pelo front-end. Avise antes de mudá-los.
