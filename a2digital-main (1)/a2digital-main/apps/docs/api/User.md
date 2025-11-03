# User

## Requisição POST para criar um usuário

Endpoint: POST `/users`

### Descrição

Esta requisição permite a criação de um usuário.

### Parâmetros de URL

- `name` (obrigatório): Nome para atualização.
- `email` (obrigatório): Email para atualização.
- `role` (obrigatório): Permissão para atualização.
- `companyId` (obrigatório): Id da companhia ao qual o usuário pertence.
- `departmentIds` (opcional): Ids de departamentos da companhia para associação.

### Exemplo de Requisição

```http
POST /users
```

### Exemplo de corpo da Requisição

```json
{
  "name": "any_name",
  "email": "any_email@email.com",
  "role": "ADMIN",
  "companyId": "f619f86b-cff8-4576-81bc-c9a419a81183",
  "departmentIds": ["f619f86b-cff8-4576-81bc-c9a419a81183"]
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
  "type": "CUSTOMER",
  "name": "any_name",
  "email": "any_email@email.com",
  "role": "ADMIN",
  "company": {
    "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
    "name": "any_company_name"
  },
  "departments": [
    {
      "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
      "title": "any_department_title",
      "description": "any_department_description"
    }
  ],
  "createdAt": "2023-09-29T14:20:25.322Z",
  "updatedAt": "2023-10-02T14:26:55.370Z"
}
```

### Possíveis Erros

- **400 Bad Request** E-mail informado pertence a outro usuário.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** A companhia com o ID especificado não foi encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição PUT para editar um usuário pelo id

Endpoint: PUT `/users/{id}`

### Descrição

Esta requisição permite a atualização de um usuário cadastrado pelo id.

### Parâmetros de URL

- `id` (obrigatório): O ID único do usuário a ser atualizado.
- `name` (opcional): Nome para atualização.
- `email` (opcional): Email para atualização.
- `role` (opcional): Permissão para atualização.
- `departmentIds` (opcional): Ids de departamentos para atualização.

### Exemplo de Requisição

```http
PUT /users/f619f86b-cff8-4576-81bc-c9a419a81183
```

### Exemplo de corpo da Requisição

```json
{
  "name": "any_name",
  "email": "any_email@email.com",
  "role": "ADMIN",
  "departmentIds": ["f619f86b-cff8-4576-81bc-c9a419a81183"]
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
  "type": "CUSTOMER",
  "name": "any_name",
  "email": "any_email@email.com",
  "role": "ADMIN",
  "company": {
    "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
    "name": "any_company_name"
  },
  "departments": [
    {
      "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
      "title": "any_department_title",
      "description": "any_department_description"
    }
  ],
  "createdAt": "2023-09-29T14:20:25.322Z",
  "updatedAt": "2023-10-02T14:26:55.370Z"
}
```

### Possíveis Erros

- **400 Bad Request** E-mail informado pertence a outro usuário.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O usuário com o ID especificado não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para obter uma lista de usuários

Endpoint: `/users/`

### Descrição

Esta requisição permite obter uma listagem com todos os usuários cadastrados.

### Parâmetros de URL

- `page` (opcional): Número da página desejada (padrão: 1).
- `per` (opcional): Número máximo de resultados por página (padrão: 15).
- `name` (opcional): Filtro de resultados por nome.
- `orderBy` (opcional): Ordernar resultados por data de criação (padrão: createdAt:asc).
  - `orderBy` (opcional): Ordenar resultados por nome em ordem alfabética decrescente ou crescente (name:desc ou name:asc).
  - `orderBy` (opcional): Ordenar resultados por email em ordem alfabética decrescente ou crescente (email:desc ou email:asc).
  - `orderBy` (opcional): Ordenar resultados por tipo em ordem alfabética decrescente ou crescente (type:desc ou type:asc).
  - `orderBy` (opcional): Ordenar resultados por createdAt em ordem alfabética decrescente ou crescente (createdAt:desc ou createdAt:asc).

### Exemplos de Requisição

```http
GET /users
GET /users?name=William%20Smith
GET /users?orderBy=name:asc
```

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
    "name": "Jon Doen",
    "email": "jondoen@example.com",
    "type": "CUSTOMER",
    "company": {
      "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
      "name": "any_company_name"
    },
    "departments": [
      {
        "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
        "title": "any_department_title",
        "description": "any_department_description"
      }
    ],
    "createdAt": "2023-09-29T12:06:23.413Z",
    "updatedAt": "2023-09-29T12:06:23.413Z"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para buscar as informações do usuário pelo id

Endpoint: GET `/users/{id}`

### Descrição

Esta requisição permite buscar as informações do usuário cadastrado pelo id ou me.

### Parâmetros de URL

- `id` (obrigatório): Insira o Id único do usuário para recuperar as informações.

  ou

- `me` (obrigatório): Insira o me para recuperar as informações do usuário logado.

### Exemplos de Requisição

```http
GET /users/me

  ou

GET /users/f619f86b-cff8-4576-81bc-c9a419a81183
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
  "type": "CUSTOMER",
  "name": "any_name",
  "email": "any_email@email.com",
  "role": "ADMIN",
  "company": {
    "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
    "name": "any_company_name"
  },
  "departments": [
    {
      "id": "f619f86b-cff8-4576-81bc-c9a419a81183",
      "title": "any_department_title",
      "description": "any_department_description"
    }
  ],
  "createdAt": "2023-09-29T14:20:25.322Z",
  "updatedAt": "2023-10-02T14:26:55.370Z"
}
```

### Possíveis Erros

- **400 Bad Request** Token inválido.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O usuário com o id fornecido não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição DELETE para deletar um usuário pelo id

Endpoint: `/users/{id}`

### Descrição

Esta requisição permite a deleção de um usuário cadastrado pelo id.

### Parâmetros de URL

- `id` (obrigatório): O ID único do usuário a ser deletado.

### Exemplo de Requisição

```http
DELETE /users/f619f86b-cff8-4576-81bc-c9a419a81183
```

### Resposta de Sucesso (204 OK)

```json
{}
```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O usuário com o ID especificado não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para geração do modelo de csv

Endpoint: GET `/users/generate-csv`

### Descrição

Esta requisição permite a geração de um modelo de planilha para cadastro de usuários em massa de acordo com o tipo de usuário.

### Exemplo de Requisição

```http
GET /users/generate-csv
```

### Resposta de Sucesso (200 OK)

Um modelo de planilha é gerado para importação em massa de usuários em csv. O modelo apresenta os seguintes campos: nome, email, areas e perfil. Para usuários A2 é acrescentado o campo companhia.
Exemplo:

```csv
nome,email,areas,perfil
Jonh,John@exemplo.com,"financeiro, social",colaborador
```

### Possíveis Erros

- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição POST para criação de usuários em massa

Endpoint: POST `/users/bulk-create`

### Descrição

Esta requisição permite a criação de usuários em massa.

### Parâmetros de URL

- `file` (obrigatório): Uma planilha válida com dados para criação de usuários:
  - `nome` (obrigatório): Nome para criação.
  - `email` (obrigatório): Email para criação.
  - `perfil` (obrigatório): Permissão para criação.
  - `areas` (opcional): Nomes de departamentos para atribuição ao usuário (para mais de um, separá-los por vírgula).
    Para usuários A2:
  - `companhia` (obrigatório): Nome da companhia para atribuição ao cliente.

### Exemplo de Requisição

```http
POST /users/bulk-create
```

### Exemplo de corpo da Requisição

```csv
nome,email,areas,perfil
Jonh,John@exemplo.com,"financeiro, social",colaborador
Will,will@exemplo.com,,colaborador
Anne,,financeiro,administrador
```

### Resposta de Sucesso (201 Created)

```json
{
  "imported_quantity": 1,
  "not_imported_quantity": 2,
  "failed_imports": [
    {
      "email": "will@example.com",
      "reason": "Role undefined does not exists"
    },
    {
      "email": "anne@example.com",
      "reason": "name or email not provided"
    },
    {
      "email": "john@example.com",
      "reason": "User created, failure to assign departments! Department with title = social not found"
    }
  ]
}
```

### Possíveis Erros

- **400 Bad Request** Nenhum arquivo enviado.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O usuário com o ID especificado não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
