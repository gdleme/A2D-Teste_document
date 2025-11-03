# NetOfficeService

O `NetOfficeService` é um serviço responsável por interagir com a API do NetOffice para obter informações e cadastrar as informações obetidas nas requesições.

## Métodos

### `getCompanies(params?: IParamsCompany): Promise<Company[]>`

### Descrição

Este método é responsável por retornar uma lista de empresas com base nos parâmetros fornecidos.

#### Parâmetros

- `id` (string): Identificador único da emprpesa.
- `name` (string): Nome da empresa.
- `document` (string): CNPJ da empresa.
- `limit` (string): Default (1000) É o total de resultados que deve ser retornado ex: (1,10) .

#### Retorno

Retorna uma `Promise` que resolve para um array de objetos `Company` que representa as informações de empresa.

```json
[
  {
    "id": "ea2c1eca-4c61-463b-9a0e-d87f34dbeb0e",
    "name": "Roberto e Yuri Alimentos ME",
    "externalId": "1",
    "document": "09.616.725/0001-83",
    "createdAt": "2023-09-28T17:08:33.763Z",
    "updatedAt": "2023-09-28T17:08:33.763Z"
  }
]
```

### `getProjects(params?: IParamsProject): Promise<Project[]>`

### Descrição

Este método é responsável por obter uma lista de projetos com base nos parâmetros especificados.

### Parâmetro

- `id` (string): Identificador único do projeto.
- `title` (string): Nome do projeto.
- `doc` (string): Status do projeto 0 ou 1.
- `companyId` (string): Identificador único da emprpesa.

#### Retorno

Retorna uma `Promise` que resolve para um array de objetos `Project` que representa as informações do projeto.

```json
[
  {
    "id": "02bdba44-8344-4d8b-bfb7-b506a143bffd",
    "title": "A2 Digital",
    "externalId": "1380",
    "company": {
      "id": "ea2c1eca-4c61-463b-9a0e-d87f34dbeb0e",
      "name": "Roberto e Yuri Alimentos ME",
      "externalId": "1",
      "document": "09.616.725/0001-83",
      "createdAt": "2023-09-28T17:08:33.763Z",
      "updatedAt": "2023-09-28T17:08:33.763Z"
    },
    "status": "CONCLUSION",
    "pending": false,
    "estimatedAt": "2023-09-28T17:16:01.680Z",
    "createdAt": "2023-09-28T17:16:01.680Z",
    "updatedAt": "2023-09-28T17:16:01.680Z"
  }
]
```

### `getScopes(ProjectId?:string): Promise<Scope[]>`

### Descrição

Este método é responsável por obter uma lista de tasks com base nos parâmetros especificados.

### Parâmetro

- `projectId` (string): Identificador único do projeto.

#### Retorno

Retorna uma `Promise` que resolve para um array de objetos `Scope` que representa as informações das categorias.

```json
[
  {
    "id": "6ddac66e-236b-42bb-9772-e93a12a11e3b",
    "title": "Atualizações",
    "externalId": "189",
    "project": {
      "id": "02bdba44-8344-4d8b-bfb7-b506a143bffd",
      "title": "A2 Digital",
      "externalId": "1380",
      "status": "CONCLUSION",
      "pending": false,
      "estimatedAt": "2023-09-28T17:16:01.680Z",
      "createdAt": "2023-09-28T17:16:01.680Z",
      "updatedAt": "2023-09-28T17:16:01.680Z"
    },
    "createdAt": "2023-09-28T17:20:52.397Z",
    "updatedAt": "2023-09-28T17:20:52.397Z"
  }
]
```

### `getTickets(params?: IParamsTicket): Promise<Ticket[]>`

### Descrição

Este método é responsável por obter uma lista de tickets com base nos parâmetros especificados.

### Parâmetro

- `id` (string): Identificador único do ticket.
- `companyId` (string): Identificador único da empresa.
- `status` (number): 0 = Aberto 1 = Processando 9 = Fechado.
- `limit` (string): Número de resultados Ex: (1,10).

#### Retorno

Retorna uma `Promise` que resolve para um array de objetos `Ticket` que representa as informações dos tickets.

```json
[
  {
    "id": "9ff5989d-4712-4ed1-ad77-192e14039837",
    "externalId": "49481",
    "assignedTo": "1",
    "description": "Abertura automatizada",
    "protocol": "2849481",
    "institutionId": null,
    "operationalTicket": "Financeiro",
    "protocoled": "2023-09-28T17:24:04.000Z",
    "parentTaskId": "9ff5989d-4712-4ed1-ad77-192e14039837",
    "createdAt": "2023-09-28T17:27:37.889Z",
    "updatedAt": "2023-09-28T17:27:37.889Z"
  }
]
```

### `getOrder(id: string): Promise<OrderWithOrderItems>`

### Descrição

Este método é responsável por retornar um pedido com base no id fornecido como parâmetro.

### Parâmetros

- `id` (string): Identificador único do pedido no NetOffice.

### Retorno

Retorna uma Promise que resolve um objeto Order com seus respectivos itens que representa as informações de pedidos.

```json
{
  "id": "0a625140-36aa-4c39-8fca-0788c5e63ef4",
  "title": "any_title",
  "externalId": "any_external_id",
  "items": [
    {
      "id": "0a625140-36aa-4c39-8fca-0788c5e63ef4",
      "title": "Any_item_title",
      "externalId": "any_item_external_id",
      "createdAt": "2023-09-28T15:00:00.000Z",
      "updatedAt": "2023-09-28T15:00:00.000Z"
    }
  ],
  "createdAt": "2023-09-28T15:00:00.000Z",
  "updatedAt": "2023-09-28T15:00:00.000Z"
}
```
