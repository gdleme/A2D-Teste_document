# Company

## Requisição GET para buscar todas as companhias

Endpoint: GET `/companies`

### Descrição

Esta requisição permite buscar todas as companhias cadastradas na base de dados. Esta rota é protegida e só pode ser acessada por usuários do tipo A2.

### Parâmetros de URL

nenhum parâmetro.

### Exemplo de Requisição

```http
GET /companies
```

### Exemplo de corpo da Requisição

Não há corpo para esta requisição.

### Resposta de Sucesso (200 OK)

```json
[
 {
  "id": "1fc616d3-4201-4690-a4d8-11d1f9fbcbcb",
  "name": "Any Company One"
 },
 {
  "id": "985da6c0-94ab-40dc-94f3-7a91c0d2d6dd",
  "name": "Any Company Two"
 },
 {
  "id": "c8b9b714-7aa9-4138-9e69-8eb81f7d14c0",
  "name": "Any Company Three"
 }
]
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
