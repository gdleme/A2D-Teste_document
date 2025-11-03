# Dashboard

## Requisição GET retornar para usuário A2 os dados cadastrados na aplicação

Endpoint: GET `/dashboard/a2`

### Descrição

Esta requisição permite retornar os dados cadastrados na aplicação, o total de usuários cadastrados, total de projetos cadastrados, o total de tarefas em andamento e total de tarefas concluídas. Esta rota é protegida e só pode ser acessada por usuários do tipo A2.

### Parâmetros de URL

nenhum parâmetro.

### Exemplo de Requisição

```http
GET /dashboard/a2
```

### Exemplo de corpo da Requisição

Não há corpo para esta requisição.

### Resposta de Sucesso (200 OK)

```json
{
  "users": 20,
  "projects": 30,
  "governance": 10,
  "task": {
    "inProgress": 10,
    "completed": 20
  }
}
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET retornar para usuário A2 os dados cadastrados na aplicação

Endpoint: GET `/dashboard/customer`

### Descrição

Esta rota tem como objetivo retornar todos os dados referentes a um cliente. Ela faz a diferenciação do tipo de usuário:

- se for um usuário `A2` (administrador ou não), essa rota deve receber o parâmetro de consulta `companyId`, contendo o id do cliente a qual deseja visualizar o dashboard;
- se caso o usuário for um `CUSTOMER`, ela então faz a diferenciação da permissão do usuário:
  - se o usuário tiver a permissão de administrador, será retornado todos os projetos atrelados a empresa, incluindo governanças;
  - se caso o usuário for um colaborador ou gerente, será retornado apenas os projetos atrelados a esse usuário, incluindo governanças.

### Parâmetros de URL

- `companyId`: contém o id de um cliente. Parâmetro obrigatório se o tipo do usuário for A2.

### Exemplo de Requisição

```http
GET /dashboard/customer
```

### Resposta de Sucesso (200 OK)

```json
{
  {
    "company": {
      "id": "db1cd0c4-4f65-44ff-ad5d-3034a3603f36",
      "name": "Companhia 1",
      "external_id": "1234"
    },
    "projects": [
      {
        "id": "2a3a938c-3c46-4303-84e1-c8a98375f8eb",
        "comercial_ticket": "34429",
        "title": "Projeto 1",
        "evolution": "2/2",
        "status": "Abertura",
        "pending": "Sim",
        "created_at": "2023-06-23T14:29:55.000Z"
      }
    ],
    "tasks": {
      "open_tasks": 4,
      "in_progress_tasks": 3,
      "closed_tasks": 8
    },
    "institutions": [
      {
        "id": "ba2e11c6-0b0b-48e0-a49f-6da7f7108ecc",
        "title": "Instituição 1",
        "count": 5
      },
      {
        "id": "3c26cdbd-53d0-44bd-8c18-3f1053f357b5",
        "title": "Instituição 2",
        "count": 1
      }
    ],
    "project_statuses": {
      "open": 14,
      "in_progress": 14,
      "closed": 0,
      "canceled": 0,
      "suspended": 0
    }
  }
}
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found:** Caso o usuário ou a companhia não sejam encontrados.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
