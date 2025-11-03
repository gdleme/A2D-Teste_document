# Banner

## Requisição POST para cadastro de banners

Endpoint: `/banners/`

### Descrição

Esta requisição permite o cadastro de um banner.

### Parâmetros de URL

- `title` (obrigatório): Título do bannner.
- `alt` (obrigatório): Url de redirecionamento de banner.
- `publishedAt` (obrigatório): Data de publicação de banner.
- `unpublishedAt` (obrigatório): Data de expiração de banner.
- `permanent` (obrigatório): Informe se o banner será permanente quando o banner expirar.
- `file` (obrigatorio): Arquivo de imagem de banner.

### Exemplos de Requisição

```http
POST /banners
```

### Resposta de Sucesso (201 CREATE)

```json
{
  "id": "7b070263-f304-4a1e-a60b-0bf5528a5331",
  "title": "Meu Banner",
  "alt": "https://www.exemplo.com/banner",
  "image": {
    "id": "A2!806543.1",
    "name": "image",
    "url": "a90da6f9-0ab3-4064-9ed9-ae8a56c44b19",
    "type": "png"
  },
  "permanent": false,
  "published_at": "2023-10-24T12:00:00.000Z",
  "unpublished_at": "2023-10-31T08:49:54.181Z",
  "created_at": "2023-10-24T12:00:00.000Z",
  "updated_at": "2023-10-24T12:00:00.000Z"
}

```

### Possíveis Erros

- **400 Bad Request** Error a realizar o upload da image.
- **400 Bad Request** Limite máximo de banners excedido para esta data de publicação.
- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para obter uma lista de banners

Endpoint: `/banners/`

### Descrição

Esta requisição permite obter uma listagem com todos os banners cadastrados.

### Parâmetros de URL

- `title` (opcional): Filtro de resultados por title.
- `publishedAt` (opcional): Filtro de resultados por data de publicação (ex: 2023-10-24T03:00:00.000Z).
- `unpublishedAt` (opcional): Filtro de resultados por data de expiração (ex: 2023-10-24T03:00:00.000Z).

### Exemplos de Requisição

```http
GET /banners
GET /banners?title=Meu%20Banner
GET /banners?publishedAt=2023-10-25T03:00:00.000Z
GET /banners?unpublishedAt=2023-10-30T03:00:00.000Z
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "7b070263-f304-4a1e-a60b-0bf5528a5331",
  "title": "Meu Banner",
  "alt": "https://www.exemplo.com/banner",
  "image": {
    "id": "A2!806543.1",
    "name": "image",
    "url": "a90da6f9-0ab3-4064-9ed9-ae8a56c44b19",
    "type": "png"
  },
  "permanent": false,
  "published_at": "2023-10-24T12:00:00.000Z",
  "unpublished_at": "2023-10-31T08:49:54.181Z",
  "created_at": "2023-10-24T12:00:00.000Z",
  "updated_at": "2023-10-24T12:00:00.000Z"
}

```

### Possíveis Erros

- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para recuperar as informações do banner por meio do seu ID

Endpoint: GET `/banners/{id}`

### Descrição

Essa solicitação possibilita a recuperação das informações de um banner cadastrado, sendo feita através do seu ID.

### Parâmetros de URL

- `id` (obrigatório): Insira o ID do banner para recuperar as informações.

### Exemplos de Requisição

```http
GET /banners/7b070263-f304-4a1e-a60b-0bf5528a533
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "7b070263-f304-4a1e-a60b-0bf5528a5331",
  "title": "Meu Banner",
  "alt": "https://www.exemplo.com/banner",
  "image": {
    "id": "A2!806543.1",
    "name": "image",
    "url": "a90da6f9-0ab3-4064-9ed9-ae8a56c44b19",
    "type": "png"
  },
  "permanent": false,
  "published_at": "2023-10-24T12:00:00.000Z",
  "unpublished_at": "2023-10-31T08:49:54.181Z",
  "created_at": "2023-10-24T12:00:00.000Z",
  "updated_at": "2023-10-24T12:00:00.000Z"
}
```

### Possíveis Erros

- **400 Bad Request** ID inválido.
- **400 Bad Request** Arquivo de imagem não foi encontrado.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O banner com o ID fornecido não pôde ser localizado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição PUT para editar as informações do banner por meio do seu ID

Endpoint: PUT `/banners/{id}`

### Descrição

Esta solicitação permite a atualização de um banner mediante o uso do ID associado.

### Parâmetros de URL

- `id` (obrigatório): O ID único do banner a ser atualizado.

### Exemplo de Requisição

```http
PUT /banners/7b070263-f304-4a1e-a60b-0bf5528a5331
```

### Exemplo de corpo da Requisição

```json
{
  "alt": "https://www.exemplo-update.com/banner",
  "publishedAt": "2023-11-01T03:00:00.000Z",
  "unpublishedAt": "2023-12-30T03:00:00.000Z"
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "7b070263-f304-4a1e-a60b-0bf5528a5331",
  "title": "Meu Banner",
  "alt": "https://www.exemplo.com-update/banner",
  "image": {
    "id": "A2!806543.1",
    "name": "image",
    "url": "a90da6f9-0ab3-4064-9ed9-ae8a56c44b19",
    "type": "png"
  },
  "permanent": false,
  "publishedAt": "2023-11-01T03:00:00.000Z",
  "unpublishedAt": "2023-12-30T03:00:00.000Z",
  "created_at": "2023-10-24T12:00:00.000Z",
  "updated_at": "2023-10-24T12:00:00.000Z"
}
```

### Possíveis Erros

- **400 Bad Request** Os campos informados não são válidos.
- **400 Bad Request** Arquivo de imagem não foi encontrado.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O banner com o ID fornecido não pôde ser localizado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição DELETE para a exclusão de um banner pelo seu ID

Endpoint: DELETE `/banners/{id}`

### Descrição

Esta requisição permite a exclusão de um banner pelo ID.

### Parâmetros de URL

- `id` (obrigatório): ID do banner a ser excluído.

### Exemplo de Requisição

```http
DELETE /banners/7b070263-f304-4a1e-a60b-0bf5528a533
```

### Resposta de Sucesso (204 No Content)

```json
{}
```

### Possíveis Erros

- **400 Bad Request** ID deve ser um UUID.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** O banner com o ID fornecido não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.