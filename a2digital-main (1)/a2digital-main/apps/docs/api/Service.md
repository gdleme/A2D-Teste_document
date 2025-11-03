# Service

## Requisição GET para listar todos os serviços

Endpoint: GET `/services`

### Descrição

Esta solicitação possibilita que o usuário obtenha uma lista com todos os serviços existentes na aplicação.

### Parâmetros de URL

Não há parâmetros de requisição.

### Exemplo de Requisição

```http
GET /services
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "0fc2d1fd-2c3d-482c-8d9f-967c84f2d556",
    "title": "any_service"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para listar todos os itens de um serviço específico

Endpoint: GET `/services/{id}/items`

### Descrição

Esta solicitação possibilita que o usuário obtenha uma lista com todos os itens de um serviço específico da aplicação.

### Parâmetros de URL

- `id` (obrigatório): ID do serviço para listagem dos respectivos itens.

### Exemplo de Requisição

```http
GET /services/6859e4a6-21cc-4974-8392-491e3b2e652d/items
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "0fc2d1fd-2c3d-482c-8d9f-967c84f2d556",
    "title": "any_service_item_title",
    "external_id": "any_service_item_external_id",
    "service_item_prices": [
      {
        "id": "0b6d7e1b-2aaa-4caf-8190-7b4af6f820b5",
        "price": 300
      }
    ],
    "service_item_costs": [
      {
        "id": "ac1b8ea7-1cab-417a-9f33-13e4430e8607",
        "title": "any_service_item_cost_title",
        "external_id": "any_service_item_cost_external_id",
        "service_item_cost_prices": [
          {
            "id": "f0cba6e3-e4dd-440e-a4c8-04027ba18a2d",
            "price": 150
          }
        ]
      }
    ]
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição POST para Criação de Pedido Adicional

Endpoint: POST `/services/other/items`

### Descrição

Esta solicitação permite a criação de um pedido adicional no sistema. Um pedido adicional é geralmente associado a "Outros Serviços", que é acionado pelo cliente quando ele quer solicitar um novo serviço que não existe no sistema e é utilizado para registrar solicitações específicas.

### Corpo da Requisição

- `description` (string): Descrição do serviços solicitado no pedido.
- `cities` (objectO): Objeto contendo informações sobre a cidade relacionada ao pedido.
- `services` (objeto): Objeto contendo as informações sobre os "outros serviços" relacionados ao pedido.

### Exemplo de Requisição

```http
GET /services/other/items
```

### Exemplo de corpo da Requisição

```json
{
  "description": "Serviços adicionais",
  "cities": {
    "id": "e5f09f5c-9f2f-11ee-8c90-0242ac120002",
    "label": "Nome da Cidade"
  },
  "services": {
    "id": "0",
    "label": "outros"
  }
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "service_id",
  "protocol": "service_protocol"
}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Quando o usuário não for encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Notas

- O título do pedido é gerado automaticamente com base nas informações da empresa do usuário.
- Este endpoint utiliza um job para interagir com o sistema externo e criar o projeto e o ticket associados ao pedido adicional.

## Requisição POST para Criação de Item em Pedido

Endpoint: POST `/services/:id/items`

### Descrição

Esta solicitação permite a criação de um pedido com um serviço existente no sistema.

### Parâmetros de URL

- `serviceId` (string): ID único do pedido ao qual o item será associado.

### Corpo de Requisição

- `totalHours` (number): Valor total de honorários associado ao pedido.
- `totalCosts` (number): Custa total associado ao pedido.
- `total` (number): Valor total associado ao item.

### Exemplo de Requisição

```http
GET /services/e5f09f5c-9f2f-11ee-8c90-0242ac120002/items
```

### Exemplo de corpo da Requisição

```json
{
  "totalHours": 10,
  "totalCosts": 500,
  "total": 1500
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "service_id",
  "protocol": "service_protocol"
}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Quando o usuário não for encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Notas

- O título do pedido é gerado automaticamente com base nas informações da empresa do usuário.
- Este endpoint utiliza um job para interagir com o sistema externo e criar o projeto e o ticket associados ao pedido adicional.
