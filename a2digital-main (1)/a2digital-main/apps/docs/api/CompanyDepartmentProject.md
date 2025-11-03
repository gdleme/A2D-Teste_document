# CompanyDepartmentProject

## Rota `POST /projects/departments`

A rota realiza a associação de departamentos a um projeto.

### Parâmetros da Solicitação

- `projectId` (obrigatório): O ID do projeto para o relacionamento.
- `departmentIds` (obrigatório): IDs de departamentos para relacionar a um projeto.

### Exemplo de Requisição

```http
POST /projects/departments
```

### Exemplo de corpo da Requisição

```json
{
  "projectId": "873b3210-a375-4afa-a880-93399ac225cc",
  "departmentIds": [
    "6e7f6f54-a499-4edd-8472-cf26596f6f09",
    "743a9b88-3f81-41d6-b8c5-6d282eb9a34c",
    "af2fcc15-5649-4c15-b18d-72267b4c42eb"
  ]
}
```

### Resposta de Sucesso (201 CREATE)

```json
{
  "project": {
    "id": "873b3210-a375-4afa-a880-93399ac225cc",
    "title": "Meu Projeto",
    "status": "OPENING",
    "pending": false,
    "estimated_at": "2023-11-22T21:44:45.217Z",
    "departments": [
      {
        "id": "6e7f6f54-a499-4edd-8472-cf26596f6f09",
        "title": "Marketing",
        "description": "marketing department",
        "created_at": "2023-11-15T21:44:45.269Z",
        "updated_at": "2023-11-15T21:44:45.269Z"
      },
      {
        "id": "743a9b88-3f81-41d6-b8c5-6d282eb9a34c",
        "title": "Administração",
        "description": "administration department",
        "created_at": "2023-11-15T21:44:45.269Z",
        "updated_at": "2023-11-15T21:44:45.269Z"
      }
    ],
    "created_at": "2023-11-15T21:44:45.269Z",
    "updated_at": "2023-11-15T21:44:45.269Z"
  },
  "failedAssociates": [
    {
      "message": "Company Department with id = af2fcc15-5649-4c15-b18d-72267b4c42eb not found"
    }
  ]
}
```

### Possíveis Erros

- **400 Bad Request** Preencha os campos obrigatórios.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O projeto com o ID fornecido não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.