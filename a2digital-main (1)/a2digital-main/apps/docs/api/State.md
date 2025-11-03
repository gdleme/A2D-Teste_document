# State

## Requisição GET para listar todos as cidades de um estado específico

Endpoint: GET `/states/{id}/cities`

### Descrição

Esta solicitação possibilita que o usuário obtenha uma lista com todos as cidades de um estado específico da aplicação.

### Parâmetros de URL

- `id` (obrigatório): ID do estado para listagem das respectivos cidades.

### Exemplo de Requisição

```http
GET /states/6859e4a6-21cc-4974-8392-491e3b2e652d/cities
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "0fc2d1fd-2c3d-482c-8d9f-967c84f2d556",
    "name": "Goiânia"
  },
  {
    "id": "6859e4a6-21cc-4974-8392-491e3b2e652d",
    "name": "Porangatu"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Estado com o ID fornecido não encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
