# UserProject

## Rota `POST /projects/users`

A rota realiza a associação de usuários a um projeto.

### Parâmetros da Solicitação

- `projectId` (obrigatório): O ID do projeto para o relacionamento.
- `userIds` (obrigatório): IDs de usuários para relacionar a um projetos.

### Exemplo de Requisição

```http
POST /projects/users
```

### Exemplo de corpo da Requisição

```json
{
  "projectId": "fa3efa0c-ef2f-4ba9-a102-067608aa61e6",
  "userIds": ["195c03de-d333-4c74-87a4-aa8156480f4c", "a07e60da-24fa-4052-b00e-2939cc1a1e42"]
}
```

### Resposta de Sucesso (201 CREATE)

```json
{
  "id": "fa3efa0c-ef2f-4ba9-a102-067608aa61e6",
  "title": "Meu Projeto",
  "pending": true,
  "status": "OPENING",
  "estimated_at": "2023-12-20T22:33:11.950Z",
  "created_at": "2023-11-10T22:33:11.950Z",
  "updated_at": "2023-11-10T22:33:11.950Z",
  "users": [
    {
      "id": "a07e60da-24fa-4052-b00e-2939cc1a1e42",
      "name": "John Doe",
      "created_at": "2023-11-10T22:33:11.950Z",
      "updated_at": "2023-11-10T22:33:11.950Z"
    },
    {
      "id": "195c03de-d333-4c74-87a4-aa8156480f4c",
      "name": "Jane Doe",
      "created_at": "2023-11-10T22:33:11.950Z",
      "updated_at": "2023-11-11T03:41:49.617Z"
    }
  ]
}
```

### Possíveis Erros

- **400 Bad Request** Preencha os campos obrigatórios.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O projeto com o ID fornecido não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
