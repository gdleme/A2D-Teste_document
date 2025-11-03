# CompanyDepartment

## Requisição POST para criar um departamento

Endpoint: POST `/companies/departments`

### Descrição

Esta requisição permite a criação de departamento.

### Parâmetros de URL

- `title` (obrigatório): Titulo do departamento.
- `description` (opcional): Descrição do departamento.
- `companyId` (opcional): Id da empresa para relacionamento.

### Exemplo de Requisição

```http
POST /companies/departments
```

### Exemplo de corpo da Requisição

```json
{
  "title": "any title",
  "description": "any description",
  "companyId": "6859e4a6-21cc-4974-8392-491e3b2e652d"
}
```

### Resposta de Sucesso (201 CREATE)

```json
{
  "id": "f2e25ef8-52d5-4604-a9c0-387d747c35ea",
  "title": "any title",
  "description": "any description",
  "company": {
    "id": "6859e4a6-21cc-4974-8392-491e3b2e652d",
    "name": "Empresa",
    "document": "45.647.877/0001-07",
    "created_at": "2023-01-15T10:00:00.000Z",
    "updated_at": "2023-01-15T14:30:00.000Z"
  },
  "created_at": "2023-10-16T16:44:43.256Z",
  "updated_at": "2023-10-16T16:44:43.256Z"
}
```

### Possíveis Erros

- **400 Bad Request** Preencha os campos obrigatórios.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** A empresa com o ID fornecido não foi encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para listagem de departamentos

Endpoint: GET `/companies/departments`

### Descrição

Esta requisição permite a listagem dos departamentos.

### Parâmetros de URL

- `title` (opcional): Pequisa pelo título do departamento.
- `companyId` (opcional): Lista todos os departamentos relacionados à uma empresa.

### Exemplo de Requisição

```http
GET /companies/departments?companyId=6859e4a6-21cc-4974-8392-491e3b2e652d
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "f2e25ef8-52d5-4604-a9c0-387d747c35ea",
  "title": "any title",
  "description": "any description",
  "createdAt": "2023-10-16T16:44:43.256Z",
  "updatedAt": "2023-10-16T16:44:43.256Z"
}
```

### Possíveis Erros

- **400 Bad Request** Token de autenticação não fornecido.
- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição DELETE para a exclusão de um departamento pelo seu ID

Endpoint: DELETE `/companies/departments/{id}`

### Descrição

Esta requisição permite a exclusão de um departamento pelo ID.

### Parâmetros de URL

- `id` (obrigatório): ID do departamento a ser excluído..

### Exemplo de Requisição

```http
DELETE /companies/departments/6859e4a6-21cc-4974-8392-491e3b2e652d
```

### Resposta de Sucesso (204 OK)

```json
{}
```

### Possíveis Erros

- **400 Bad Request** ID deve ser um UUID.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O departamento com o ID fornecido não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para exibir o departamento

Endpoint: GET `/companies/departments/{id}`

### Descrição

Esta requisição permitir a busca do departamento pelo id.

### Parâmetros de URL

- `id` (obrigatório): Identificador único do departamento.

### Exemplo de Requisição

```http
GET /companies/departments/f2e25ef8-52d5-4604-a9c0-387d747c35ea
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "f2e25ef8-52d5-4604-a9c0-387d747c35ea",
  "title": "any title",
  "description": "any description",
  "company": {
    "id": "6859e4a6-21cc-4974-8392-491e3b2e652d",
    "name": "Empresa",
    "document": "45.647.877/0001-07",
    "created_at": "2023-01-15T10:00:00.000Z",
    "updated_at": "2023-01-15T14:30:00.000Z"
  },
  "created_at": "2023-10-16T16:44:43.256Z",
  "updated_at": "2023-10-16T16:44:43.256Z"
}
```

### Possíveis Erros

- **400 Bad Request** Identificador único inválido.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O departamento com o id fornecido não foi encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição PUT para editar um departamento pelo id

Endpoint: PUT `/companies/departments/{id}`

### Descrição

Esta requisição permite a atualização de um departamento cadastrado pelo id.

### Parâmetros de URL

- `id` (obrigatório): Identificador único do departamento.
- `title` (obrigatório): Título do departamento.
- `description` (opcional): Título do departamento.

### Exemplo de Requisição

```http
PUT /companies/departments/f2e25ef8-52d5-4604-a9c0-387d747c35ea
```

### Exemplo de corpo da Requisição

```json
{
  "title": "any title",
  "description": "any description"
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "f2e25ef8-52d5-4604-a9c0-387d747c35ea",
  "title": "any title",
  "description": "any description",
  "company": {
    "id": "6859e4a6-21cc-4974-8392-491e3b2e652d",
    "name": "Empresa",
    "document": "45.647.877/0001-07",
    "created_at": "2023-01-15T10:00:00.000Z",
    "updated_at": "2023-01-15T14:30:00.000Z"
  },
  "created_at": "2023-10-16T16:44:43.256Z",
  "updated_at": "2023-10-16T16:44:43.256Z"
}
```

### Possíveis Erros

- **400 Bad Request** Identificador único inválido.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O departamento com o id fornecido não foi encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
