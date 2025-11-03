# Project

## Rota `GET /projects`

A rota `GET /projects` permite listar projetos com base em filtros específicos.

### Parâmetros da Solicitação

A solicitação aceita os seguintes parâmetros de consulta:

- `companyId` (obrigatório): O ID da empresa à qual os projetos estão associados.
- `userId` (opcional): O ID do usuário associado aos projetos.
- `search` (opcional): Termo a ser procurado dentro dos dados de um projeto.
- `per` (opcional): O número de projetos a serem retornados por página (padrão: 10).
- `page` (opcional): O número da página a ser recuperada (padrão: 1).
- `title` (opcional): O título dos projetos a serem filtrados.
- `date` (opcional): A data de cadastro dos projetos a serem filtrados.

### Exemplos de Solicitação

```http
GET /projects?companyId=3&userId=undefined&title=Cascione
GET /projects?companyId=3&date=2023-06-23T03:00:00.000Z
```

### Resposta

A rota retorna uma resposta JSON com a lista de projetos com base nos filtros especificados. Cada projeto na lista possui os seguintes campos:

- `id` (string): O ID do projeto.
- `title` (string): O título do projeto.
- `external_id` (string): O ID externo do projeto.
- `company` (objeto): Informações sobre a empresa associada ao projeto, incluindo:
  - `id` (string): O ID da empresa.
  - `name` (string): O nome da empresa.
  - `document` (string): O número de documento da empresa.
  - `external_id` (string): O ID externo da empresa.
  - `created_at` (string): Data de criação da empresa.
  - `updated_at` (string): Data de atualização da empresa.
- `scopes` (array): Escopos associados ao projeto.
  - `tasks` (array): Tasks associadas ao escopo.
    - `protocol` (string): O número de procolo da task
- `user` (string): Nome do colaborador que abriu o chamado.
- `status` (string): O status do projeto.
- `pending` (boolean): Indica se o projeto está pendente.
- `estimated_at` (string): Data estimada do projeto.
- `created_at` (string): Data de criação do projeto.
- `updated_at` (string): Data de atualização do projeto.

A resposta também inclui metadados para paginar os resultados, incluindo links para as páginas anteriores e seguintes, o número da página atual e o total de páginas e o total de projetos.

Exemplo de resposta:

```json
{
  "data": [
    {
      "id": "feb95b54-0ab7-4c7a-a9ce-a0fef36eea57",
      "title": "[29/72] - Cascione, Pulino, Boulos e Santos - Sociedade de Advogados - Representação Market Pay e Adm. Market Pay Br",
      "external_id": "3299",
      "company": {
        "id": "62fea66a-1361-49fc-b8ca-a729f565036a",
        "name": "[29] - CASCIONE, PULINO E BOULOS - SOCIEDADE DE ADVOGADOS",
        "document": "10844817000108",
        "external_id": "23",
        "createdAt": "2023-10-18T14:20:14.349Z",
        "updatedAt": "2023-10-18T14:20:14.349Z"
      },
      "scopes": [
        {
          "tasks": [
            {
              "protocol": "1234"
            }
          ]
        }
      ],
      "user": "Fulano de Tal",
      "status": "CONCLUSION",
      "pending": true,
      "estimated_at": null,
      "created_at": "2023-10-19T16:06:10.355Z",
      "updated_at": "2023-10-19T16:06:10.355Z"
    }
  ],
  "links": {
    "prev": null,
    "self": "/projects?per=6&page=1&companyId=3&userId=undefined&title=Cascione",
    "next": null,
    "first": "/projects?per=6&page=1&companyId=3&userId=undefined&title=Cascione",
    "last": "/projects?per=6&page=1&companyId=3&userId=undefined&title=Cascione"
  },
  "meta": {
    "current_page": 1,
    "next_page": null,
    "prev_page": null,
    "total_pages": 1,
    "total_count": 6
  }
}
```

### Códigos de Resposta

- `200 OK`: A solicitação foi bem-sucedida, e a lista de projetos foi retornada.
- `400 Bad Request`: A solicitação contém parâmetros inválidos ou em falta.

---

## Rota `GET /projects/:idNav`

A rota `GET /projects/:idNav` permite recuperar informações detalhadas sobre um projeto com base no ID de navegação fornecido.

### Parâmetros da Solicitação

- `idNav` (obrigatório): O ID de navegação do projeto a ser recuperado.

### Exemplos de Solicitação

```http
GET /projects/7053f09c-f870-487d-8aed-e36964c270f0
```

### Resposta

A rota retorna uma resposta JSON com informações detalhadas sobre o projeto com base no ID de navegação fornecido. A resposta inclui os seguintes campos:

- `id` (string): O ID do projeto.
- `external_id` (string): O ID externo do projeto.
- `comercial_ticket` (string): O número do ticket comercial associado ao projeto.
- `title` (string): O título do projeto.
- `estimated_at` (string): Data estimada do projeto.
- `pending` (boolean): Indica se o projeto está pendente.
- `status` (string): O status do projeto.
- `created_at` (string): Data de criação do projeto.
- `updated_at` (string): Data de atualização do projeto.
- `company` (objeto): Informações sobre a empresa associada ao projeto, incluindo:
  - `id` (string): O ID da empresa.
  - `name` (string): O nome da empresa.
- `scopes` (array): Escopos associados ao projeto, incluindo detalhes das tarefas em cada escopo.
- `user_project` (objeto): Informações sobre o usuário associado ao projeto.

### Exemplo de resposta bem-sucedida

```json
{
  "id": "7053f09c-f870-487d-8aed-e36964c270f0",
  "external_id": "any_external_id",
  "comercial_ticket": "123456",
  "title": "any_title",
  "estimated_at": "2023-10-24T15:05:45.907Z",
  "pending": true,
  "status": "OPENING",
  "created_at": "2023-10-24T15:05:45.908Z",
  "updated_at": "2023-10-24T15:05:45.908Z",
  "company": {
    "id": "26bdf858-0848-4b0f-a940-7b43105160e5",
    "name": "any_name_project"
  },
  "scopes": [
    {
      "id": "4f98b2d2-4831-433d-9305-6328a7ca35a8",
      "external_id": "scope_external_id",
      "title": "scope title",
      "created_at": "2023-10-24T15:05:45.914Z",
      "updated_at": "2023-10-24T15:05:45.914Z",
      "tasks": [
        {
          "id": "506ebc34-b95a-49da-9193-b4af5305fbf9",
          "description": "task_description",
          "operational_ticket": "311654",
          "protocol": "123456",
          "status": "OPEN",
          "protocoled": null,
          "service_title": "Coordenação do Registro de Ato Societário perante a Junta Comercial",
          "service_city": "Vitória",
          "service_uf": "ES",
          "institution": {
            "title": "institution_title"
          },
          "assigned_user": {
            "name": "user_name",
             "email": "email@email.com"
          },
          "task_pendencies": [
            {
              "id": "4f98b2d2-4831-433d-9305-6328a7ca35a8",
              "title": "pendency_title",
              "issue_at": "2023-01-01T00:00:00.000Z"
            }
          ],
          "task_documents": [
            {
              "id": "60c08461-0a2a-4563-ba03-632f5019c1bc",
              "document_id": "any_document_id",
              "task_id": "any_task_id",
              "created_at": "2023-10-24T15:07:16.019Z",
              "updated_at": "2023-10-24T15:07:16.019Z",
              "document": {
                "title": "document_title",
                "url": "url"
              }
            }
          ]
        }
      ]
    }
  ],
  "user_project": [
    {
      "id": "7a8c039f-5085-43d3-b4fa-820176b388a0",
      "name": "user_name"
    }
  ]
  "departments": [
    {
      "id": "7a8c039f-5085-43d3-b4fa-820176b388a0",
      "title": "department_title"
    }
  ]
}
```

### Códigos de Resposta

`200 OK`: A solicitação foi bem-sucedida, e as informações detalhadas do projeto foram retornadas.
`404 Not Found`: Lançada quando o projeto com o ID de navegação especificado não foi encontrado.

## Rota `GET /projects/users`

A rota `GET /projects/users` permite atribuir usuários a um projeto específico. Os usuários fornecidos serão associados ao projeto, desde que ainda não estejam associados a ele.

### Parâmetros da Solicitação

A solicitação aceita os seguintes parâmetros de consulta:

- `projectId` (obrigatório): O ID do projeto.
- `userIds` (obrigatório): Uma lista de IDs de usuários que vão ser associados ao projeto.

### Exemplos de Solicitação

```http
GET /projects/users
```

### Exemplo de corpo da Requisição

```http
{
  "projectId": "project_id_here",
  "userIds": ["user_id_1", "user_id_2"]
}
```

### Exemplo de Corpo da Resposta

```json
{
  "id": "56768b14-9e5f-11ee-8c90-0242ac120002",
  "title": "Project Title",
  "pending": false,
  "status": "CLOSED",
  "estimated_at": "2023-01-01T00:00:00.000Z",
  "created_at": "2023-01-01T00:00:00.000Z",
  "updated_at": "2023-01-01T00:00:00.000Z",
  "users": [
    {
      "id": "user_id_1",
      "name": "User Name 1",
      "created_at": "2023-01-01T00:00:00.000Z",
      "updated_at": "2023-01-01T00:00:00.000Z"
    },
    {
      "id": "user_id_2",
      "name": "User Name 2",
      "created_at": "2023-01-01T00:00:00.000Z",
      "updated_at": "2023-01-01T00:00:00.000Z"
    }
  ]
}
```

### Códigos de Resposta

- `200 OK`: A solicitação foi bem-sucedida, e a lista de projetos foi retornada.
- `404 Not Found`: Projeto não encontrado.
- `400 Bad Request`: A solicitação contém parâmetros inválidos ou em falta.

## Rota `GET /projects/departments`

A rota `GET /projects/departments` permite atribuir usuários a um projeto específico. Os usuários fornecidos serão associados ao projeto, desde que ainda não estejam associados a ele.

### Parâmetros da Solicitação

A solicitação aceita os seguintes parâmetros de consulta:

- `projectId` (obrigatório): O ID do projeto.
- `departmentIds` (obrigatório): Uma lista de IDs de departamentos que vão ser associados ao projeto.

### Exemplos de Solicitação

```http
GET /projects/departments
```

### Exemplo de corpo da Requisição

```http
{
  "projectId": "project_id_here",
  "departmentIds": ["department_id_1", "department_id_2"]
}
```

### Exemplo de Corpo da Resposta

```json
{
  "project": {
    "id": "project_id_here",
    "title": "Project Title",
    "status": "In Progress",
    "pending": false,
    "estimated_at": "2023-01-01T00:00:00.000Z",
    "departments": [
      {
        "id": "department_id_1",
        "title": "Department Title 1",
        "description": "Department Description 1",
        "created_at": "2023-01-01T00:00:00.000Z",
        "updated_at": "2023-01-01T00:00:00.000Z"
      },
      {
        "id": "department_id_2",
        "title": "Department Title 2",
        "description": "Department Description 2",
        "created_at": "2023-01-01T00:00:00.000Z",
        "updated_at": "2023-01-01T00:00:00.000Z"
      }
    ],
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-01T00:00:00.000Z"
  },
  "failedAssociates": [
    { "message": "Company Department with id = department_id_3 not found" },
    { "message": "Company Department with id = department_id_4 not found" }
  ]
}

```

### Códigos de Resposta

- `200 OK`: A solicitação foi bem-sucedida, e a lista de projetos foi retornada.
- `404 Not Found`: Projeto não encontrado.
- `400 Bad Request`: A solicitação contém parâmetros inválidos ou em falta.
