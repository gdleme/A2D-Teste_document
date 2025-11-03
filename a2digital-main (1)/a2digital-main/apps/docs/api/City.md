# City

## Requisição GET para Listagem de Cidades

Endpoint: GET `/cities`

### Descrição

Esta solicitação possibilita que o usuário obtenha uma lista com todas as cidades existentes na aplicação.

### Parâmetros de URL

Não há parâmetros de requisição.

### Exemplo de Requisição

```http
GET /cities
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "city_id",
    "name": "Nome da Cidade"
  },
  {
    "id": "another_city_id",
    "name": "Outra Cidade"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
