# PriceTable

## Requisição POST para criação de tabela de preços

Endpoint: POST `/price-table/bulk-create`

### Descrição

Esta solicitação possibilita que o usuário cadastrar uma tabela de preços padrão ou associada a uma companhia específica existente na aplicação.

### Parâmetros de URL

- `file` (obrigatório): Planilha com os dados necessários para criação da tabela de preços.
- `companyId` (opcional): ID da companhia a ser associada a tabela de preços.
- `expiredAt` (opcional): Data de expiração da tabela de preços.

### Exemplo de Requisição

```http
POST /price-table/bulk-create
```

### Exemplo de corpo da Requisição

```multipart
{
  "file": tabela-precos.xlsx,
  "companyId": "7d490f96-1fd5-472f-b82c-daa07ba1b244",
  "expiredAt": "2023-12-31"
}
```

### Resposta de Sucesso (200 OK)

```json
{
 "fees": {
  "imported_quantity": 2,
  "not_imported_quantity": 1,
  "failed_imports": [
   {
    "reason": "State with name = lorem ipsum not found",
    "data": {
     "servico": "Autenticação Municipal",
     "codigo_netoffice": 4,
     "descricao": "Autenticação do Livro de Atas de Assembléia Geral Perante a Junta Comercial",
     "valor": 550,
     "estado": "AL"
    }
   }
  ]
 },
 "costs": {
  "imported_quantity": 1,
  "not_imported_quantity": 1,
  "failed_imports": [
   {
    "reason": "City with name = lorem ipsum not found",
    "data": {
     "codigo_netoffice": 1,
     "custas": 2,
     "descricao": "Convênio",
     "valor": 55,
     "cidade": "Maceió",
     "estado": "AL"
    }
   }
  ]
 }
}
```

### Possíveis Erros

- **400 Bad Request:** Nenhum arquivo enviado.
- **400 Bad Request:** Data de expiração para a tabela associada a companhia não informada.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Companhia com o ID fornecido não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição DELETE para deleção da tabela de preço associada a uma companhia

Endpoint: DELETE `/price-table/{id}`

### Descrição

Esta solicitação possibilita que o usuário exclua uma tabela de preços associada a uma companhia específica existente na aplicação.

### Parâmetros de URL

- `id` (obrigatório): ID da planilha associada a uma companhia.

### Exemplo de Requisição

```http
DELETE /price-table/7d490f96-1fd5-472f-b82c-daa07ba1b244
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
{}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Tabela de preço com o ID fornecido não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para Listagem de Tabelas de Preços

Endpoint: GET `/price-table`

### Descrição

Esta solicitação retorna a lista de todas as tabelas de preços cadastradas no sistema, com suporte a filtros.

### Parâmetros de URL

- `per` (opcional, padrão: 10): Número de registros por página.
- `page` (opcional, padrão: 1): Página desejada.
- `createdAt` (opcional): Data de criação das tabelas de preços.
- `expiredAt` (opcional): Data de expiração das tabelas de preços.
- `document` (opcional): Documento associado às tabelas de preços.
- `title` (opcional): Título das tabelas de preços.

### Exemplo de Requisição

```http
GET /price-table?per=10&page=1&createdAt=2023-01-01&expiredAt=2023-12-31&document=123456789&title=Table 1
```

### Exemplo de corpo da Requisição

Não há corpo para a requisição.

### Resposta de Sucesso (200 OK)

```json
{
  "data": [
    {
      "id": "price_table_id",
      "title": "Nome da Tabela",
      "company_price_tables": [
        {
          "id": "company_price_table_id",
          "expired_at": "2023-12-31T23:59:59Z"
        }
      ],
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T12:34:56Z"
    }
  ],
  "links": {
    "prev": null,
    "self": "/price-table?per=10&page=1",
    "next": "/price-table?per=10&page=2",
    "first": "/price-table?per=10&page=1",
    "last": "/price-table?per=10&page=5"
  },
  "meta": {
    "current_page": 1,
    "next_page": 2,
    "prev_page": null,
    "total_pages": 5,
    "total_count": 50
  }
}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para Detalhes da Tabela de Preços

Endpoint: GET `/price-table/:id`

### Descrição

Esta solicitação retorna detalhes específicos de uma tabela de preços, incluindo informações sobre itens de pedido, preços associados e tabelas de preços de empresas.

### Parâmetros de URL

- `id` (obrigatório): ID da planilha associada a uma companhia.

### Exemplo de Requisição

```http
GET /price-table/7d490f96-1fd5-472f-b82c-daa07ba1b244
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "price_table_id",
  "title": "Nome da Tabela",
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T12:34:56Z",
  "company_price_tables": [
    {
      "id": "company_price_table_id",
      "expired_at": "2023-12-31T23:59:59Z"
    }
  ],
  "service_items": [
    {
      "id": "service_item_id",
      "title": "Nome do Item de Pedido",
      "external_id": "external_id_do_item",
      "updated_at": "2023-01-01T12:34:56Z",
      "service_item_price": {
        "id": "service_item_price_id",
        "price": 100.00,
        "city": {
          "id": "city_id",
          "name": "Nome da Cidade"
        },
        "state": {
          "id": "state_id",
          "name": "Nome do Estado"
        }
      },
      "service_item_cost_prices": [
        {
          "id": "service_item_cost_price_id",
          "price": 50.00,
          "city": {
            "id": "city_id",
            "name": "Nome da Cidade"
          },
          "state": {
            "id": "state_id",
            "name": "Nome do Estado"
          }
        }
      ],
      "company_price_tables": [
        {
          "id": "company_price_table_id",
          "expired_at": "2023-12-31T23:59:59Z"
        }
      ]
    }
  ]
}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Tabela de preço com o ID fornecido não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição PUT para Atualização de Tabela de Preços

Endpoint: PUT `/price-table/:id`

### Descrição

Este endpoint permite a atualização de uma tabela de preços, incluindo informações sobre a tabela em si, tabelas de preços de empresas associadas, preços de itens de pedido e preços de custo associados.

### Parâmetros de URL

- `id` (obrigatório): ID da planilha associada a uma companhia.

### Corpo da Requisição

- `companyPriceTable` (opcional): Objeto contendo informações sobre a tabela de preços da empresa associada.
- `serviceItemPrice` (opcional): Objeto contendo informações sobre o preço do item de pedido.
- `serviceItemCostPrices` (opcional): Lista de objetos contendo informações sobre os preços de custo dos itens de pedido.

### Exemplo de Requisição

```http
PUT /price-table/7d490f96-1fd5-472f-b82c-daa07ba1b244
```

### Exemplo de corpo da Requisição

```json
{
  "companyPriceTable": {
    "id": "company_price_table_id",
    "expiredAt": "31/12/2023"
  },
  "serviceItemPrice": {
    "id": "service_item_price_id",
    "price": 100.00
  },
  "serviceItemCostPrices": [
    {
      "id": "service_item_cost_price_id",
      "price": 50.00
    }
  ]
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "price_table": {
    "id": "price_table_id",
    "title": "Nome da Tabela",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T12:34:56Z"
  },
  "company_price_table": {
    "id": "company_price_table_id",
    "expired_at": "2023-12-31T23:59:59Z",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T12:34:56Z"
  },
  "service_item_price": {
    "id": "service_item_price_id",
    "price": 100.00,
    "city": {
      "id": "city_id",
      "name": "Nome da Cidade"
    },
    "state": {
      "id": "state_id",
      "name": "Nome do Estado"
    },
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T12:34:56Z"
  },
  "service_item_cost_prices": [
    {
      "id": "service_item_cost_price_id",
      "price": 50.00,
      "city": {
        "id": "city_id",
        "name": "Nome da Cidade"
      },
      "state": {
        "id": "state_id",
        "name": "Nome do Estado"
      },
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T12:34:56Z"
    }
  ]
}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Tabela de preço, cliente e pedido não forem encontrados.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para Download de Tabela de Preços em Formato Excel

Endpoint: GET `/price-table/:id/download`

### Descrição

Este endpoint permite baixar uma tabela de preços em formato Excel (XLSX). O arquivo contém duas abas, uma para honorários e outra para custas associados à tabela de preços.

### Parâmetros de URL

- `id` (obrigatório): ID da planilha associada a uma companhia.

### Exemplo de Requisição

```http
GET /price-table/7d490f96-1fd5-472f-b82c-daa07ba1b244/download
```

### Resposta de Sucesso (200 OK)

A resposta é um arquivo Excel (XLSX) contendo duas abas: "Honorários" e "Custas".

#### Estrutura do Arquivo Excel

O arquivo Excel contém duas abas:

##### Honorários

- `servico` (string): Nome do serviço associado ao preço do item de pedido.
- `codigo_netoffice` (string): Código NetOffice associado ao pedido.
- `descricao` (string): Descrição do serviço.
- `valor` (string): Valor do serviço.
- `cidade` (string): Nome da cidade associada ao preço do item de pedido.
- `estado` (string): Nome do estado associado ao preço do item de pedido.

##### Custos

- `codigo_netoffice` (string): Código NetOffice associado ao custo do item de pedido.
- `custas` (string): Código NetOffice associado à custa.
- `descricao` (string): Descrição da custa.
- `valor` (string): Valor da custa.
- `cidade` (string): Nome da cidade associada à custa do item de pedido.
- `estado` (string): Nome do estado associado à custa do item de pedido.

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Tabela de preço não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição DELETE para Remoção em Massa de Tabelas de Preços

Endpoint: DELETE `/price-table/bulk-remove`

### Descrição

Este endpoint permite a remoção em massa de tabelas de preços com base nos IDs fornecidos.

### Corpo da Requisição

- `ids` (obrigatório): Um array de IDs representando as tabelas de preços que serão removidas.

### Exemplo de Requisição

```http
DELETE /price-table/bulk-remove
```

### Exemplo de corpo da Requisição

```json
{
  "ids": ["price_table_id_1", "price_table_id_2", "price_table_id_3"]
}
```

### Resposta de Sucesso (204 No Content)

A resposta indica que as tabelas de preços foram removidas com sucesso.

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Tabela de preço não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
