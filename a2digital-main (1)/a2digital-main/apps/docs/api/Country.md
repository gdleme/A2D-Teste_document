# Country

## Requisição GET para listar todos os países

Endpoint: GET `/countries`

### Descrição

Esta solicitação possibilita que o usuário obtenha uma lista com todos os países existentes na aplicação.

### Parâmetros de URL

Não há parâmetros de requisição.

### Exemplo de Requisição

```http
GET /countries
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "0fc2d1fd-2c3d-482c-8d9f-967c84f2d556",
    "name": "Brasil"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para listar todos os estados de um país específico

Endpoint: GET `/countries/{id}/states`

### Descrição

Esta solicitação possibilita que o usuário obtenha uma lista com todos os estados de um país específico da aplicação.

### Parâmetros de URL

- `id` (obrigatório): ID do país para listagem dos respectivos estados. Esse campo também aceita a string 'Brasil' como parâmetro (necessário para listagem default dos estados do país Brasil).

### Exemplo de Requisição

```http
GET /countries/6859e4a6-21cc-4974-8392-491e3b2e652d/states
OU
GET /countries/brasil/states
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "0fc2d1fd-2c3d-482c-8d9f-967c84f2d556",
    "name": "GO"
  },
  {
    "id": "6859e4a6-21cc-4974-8392-491e3b2e652d",
    "name": "RJ"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** País com o ID fornecido não encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
